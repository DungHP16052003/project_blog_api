// post.service.js - SỬA ĐỔI QUAN TRỌNG
const {
  Post,
  Topic,
  Comment,
  User,
  Like,
  Tag,
  sequelize,
  Sequelize,
} = require("@/models/index");
const { faker } = require("@faker-js/faker");
const { nanoid } = require("nanoid");
const { where, Op, Model } = require("sequelize");
const { default: slugify } = require("slugify");
const topicService = require("./topic.service");

class PostsService {
  async getAll(currentUser) {
    try {
      const posts = await Post.findAll({
        include: [
          { model: Topic, as: "topics" },
          {
            model: User,
            as: "user",
            attributes: ["id", "avatar", "username", "first_name", "last_name"],
          },
          {
            model: User,
            as: "usersBookmarked",
            attributes: ["id"],
          },
          // ✅ THÊM: Include likes để check user đã like chưa
          {
            model: Like,
            as: "likes",
            attributes: ["user_id"],
            required: false,
          },
        ],
      });

      return this.handleLikeAndBookmarkFlags(posts, currentUser);
    } catch (error) {
      throw new Error("Get fail");
    }
  }

  // ✅ SỬA: handleLikeAndBookmarkFlags - thêm logic check like
  handleLikeAndBookmarkFlags(posts, currentUser) {
    if (!currentUser) {
      return posts.map((post) => ({
        ...post.toJSON(),
        is_like: false,
        is_bookmark: false,
      }));
    }

    return posts.map((post) => {
      const isBookmarked = post.usersBookmarked?.some(
        (user) => user.id === currentUser.id
      );

      // ✅ THÊM: Check user đã like post này chưa
      const isLiked = post.likes?.some(
        (like) => like.user_id === currentUser.id
      );

      return {
        ...post.toJSON(),
        is_bookmark: isBookmarked || false,
        is_like: isLiked || false, // ✅ QUAN TRỌNG: Trả về trạng thái like thực tế
      };
    });
  }

  async toggleLike(currentUser, postId) {
    if (!currentUser)
      throw new Error("You must be logged in to like this post.");

    const post = await Post.findByPk(postId);
    if (!post) throw new Error("Post not found");

    const existingLike = await Like.findOne({
      where: {
        likeable_id: postId,
        user_id: currentUser.id,
        likeable_type: "Post",
      },
    });

    let isLiked;

    if (existingLike) {
      await existingLike.destroy();
      post.likes_count = Math.max(0, (post.likes_count ?? 0) - 1);
      post.is_like = false;
      isLiked = false;
    } else {
      await Like.create({
        likeable_id: postId,
        user_id: currentUser.id,
        likeable_type: "Post",
      });
      post.likes_count = (post.likes_count ?? 0) + 1;
      post.is_like = true;
      isLiked = true;
    }

    await post.save();

    return {
      isLiked,
      likesCount: post.likes_count,
      postId: postId,
    };
  }

  async toggleBookmark(currentUser, postId) {
    if (!currentUser) {
      throw new Error("You must be logged in to bookmark this post.");
    }

    const post = await Post.findByPk(postId);
    if (!post) throw new Error("Post not found");

    const user = await User.findByPk(currentUser.id);
    const isBookmarked = await user.hasBookmarkedPost(post);

    if (isBookmarked) {
      await user.removeBookmarkedPost(post);
      return { isBookmarked: false, postId };
    } else {
      await user.addBookmarkedPost(post);
      return { isBookmarked: true, postId };
    }
  }

  // Các method khác giữ nguyên...
  async getListByTopicId(currentUser, topic_id) {
    try {
      const post = await Post.findAll({
        include: [
          {
            model: Topic,
            as: "topics",
            where: { id: topic_id },
          },
          {
            model: User,
            as: "user",
          },
          {
            model: User,
            as: "usersBookmarked",
          },

          {
            model: Like,
            as: "likes",
            attributes: ["user_id"],
            required: false,
          },
        ],
      });
      return this.handleLikeAndBookmarkFlags(post, currentUser);
    } catch (error) {
      throw new Error("Topic fail");
    }
  }

  async getBySlug(slug, currentUser) {
    try {
      const post = await Post.findOne({
        where: {
          slug: slug,
          status: "published",
          published_at: {
            [Op.lte]: new Date(),
          },
        },
        include: [
          {
            model: User,
            as: "user",
          },
          {
            model: User,
            as: "usersBookmarked",
            attributes: ["id"],
            through: { attributes: [] },
          },
          {
            model: Topic,
            as: "topics",
          },
          {
            model: Tag,
            as: "tags",
          },
        ],
      });

      if (!post) throw new Error("Post not found");
      return this.handleLikeAndBookmarkFlags([post], currentUser);
    } catch (error) {
      console.error(error);
      throw new Error("Get fail by slug");
    }
  }

  async getByUsername(username, currentUser) {
    try {
      console.log("🔎 Service - getByUsername username:", username);

      // tìm user theo username
      const user = await User.findOne({ where: { username } });
      if (!user) {
        console.warn("⚠️ User not found:", username);
        throw new Error("User not found");
      }

      console.log("✅ Found user:", user.id);

      // lấy posts
      const posts = await Post.findAll({
        where: {
          user_id: user.id,
          status: "published",
          published_at: { [Op.lte]: new Date() }, // tên cột đúng
        },
        include: [
          { model: Topic, as: "topics" },
          {
            model: User,
            as: "user", // alias đúng với Post.belongsTo(User, { as: "user" })
            attributes: ["id", "avatar", "username", "first_name", "last_name"],
          },
          {
            model: User,
            as: "usersBookmarked",
            attributes: ["id"],
          },
          {
            model: Like,
            as: "likes",
            attributes: ["user_id"],
            required: false,
          },
        ],
      });

      console.log("✅ Found posts:", posts.length);

      return this.handleLikeAndBookmarkFlags(posts, currentUser || null);
    } catch (err) {
      console.error("❌ Service getByUsername error:", err.message);
      throw err;
    }
  }

  async getBookmarkedPostsByUser(currentUser) {
    try {
      console.log("Current user:", currentUser); // Debug

      if (!currentUser)
        throw new Error("You must be logged in to access this.");

      const user = await User.findByPk(currentUser.id, {
        include: [
          {
            model: Post,
            as: "bookmarkedPosts",
            through: {
              attributes: ["id", "createdAt", "post_id", "user_id"],
            },
            include: [
              {
                model: Topic,
                as: "topics",
              },
              {
                model: User,
                as: "user",
                attributes: ["id", "first_name", "last_name", "avatar"],
              },
              {
                model: User,
                as: "usersBookmarked",
                attributes: ["id"],
              },
            ],
          },
        ],
      });

      console.log("Found user:", user ? "Yes" : "No"); // Debug
      console.log(
        "Bookmarked posts count:",
        user?.bookmarkedPosts?.length || 0
      ); // Debug

      const posts = user?.bookmarkedPosts || [];
      return this.handleLikeAndBookmarkFlags(posts, currentUser);
    } catch (error) {
      console.error("Service error:", error); // Debug
      throw error;
    }
  }
  async getListMyPost(currentUser) {
    if (!currentUser) throw new Error("You must be logged in to view posts.");
    try {
      const posts = await Post.findAll({
        where: {
          user_id: currentUser.id,
        },
        include: [
          { model: Topic, as: "topics" },
          {
            model: User,
            as: "user",
            attributes: ["id", "avatar", "username", "first_name", "last_name"],
          },
          {
            model: User,
            as: "usersBookmarked",
            attributes: ["id"],
          },
          // ✅ THÊM: Include likes để check user đã like chưa
          {
            model: Like,
            as: "likes",
            attributes: ["user_id"],
            required: false,
          },
        ],
      });

      return this.handleLikeAndBookmarkFlags(posts, currentUser);
    } catch (error) {
      throw new Error("Get fail");
    }
  }

  async getRelatedPosts(curentPostId, currentUser) {
    const curentPostTopic = await Post.findOne({
      where: {
        id: curentPostId,
        status: published,
        published_at: { [Op.lte]: new Date() },
      },
      include: {
        model: Topic,
        as: "topics",
        through: { attributes: [] },
      },
    });

    if (curentPostTopic) throw new Error("Post not found");

    const topicIds = curentPostTopic.topics.map((item) => item.id);

    let allPosts = [];

    if (topicIds.length === 0) {
      const posts = await Post.findAll({
        where: { id: { [Op.not]: curentPostId } },
        limit: 3,
        order: Sequelize.literal("RAND()"),

        include: [
          { model: Topic, as: "topics" },
          {
            model: User,
            as: "user",
            attributes: ["id", "avatar", "first_name", "fullname", "last_name"],
          },
          {
            model: User,
            as: "usersBookmarked",
            attributes: ["id"],
          },
        ],
      });
      allPosts = posts;
    }

    const postByTopics = await Post.findAll({
      where: { id: { [Op.not]: curentPostId } },
      include: [
        {
          model: Topic,
          as: "topics",
          through: { attributes: [] },
          where: {
            id: topicIds,
          },
        },
        {
          model: User,
          as: "user",
          attributes: ["id", "avatar", "first_name", "fullname", "last_name"],
        },
        {
          model: User,
          as: "usersBookmarked",
          attributes: ["id"],
        },
      ],
      limit: 3,
      order: sequelize.literal("RAND()"),
    });
    if (postByTopics.length >= 3) {
      allPosts = postByTopics;
    }

    const existingIds = postByTopics.map((item) => item.id);
    const excludeIds = [currentPostId, ...existingIds];

    const morePosts = await Post.findAll({
      where: {
        id: { [Op.notIn]: excludeIds },
        status: "published",
        published_at: { [Op.lte]: new Date() },
      },
      include: [
        {
          model: Topic,
          as: "topics",
          through: { attributes: [] },
        },
        {
          model: User,
          as: "user",
          attributes: ["id", "avatar", "fullname", "first_name", "last_name"],
        },
        {
          model: User,
          as: "usersBookmarked",
          attributes: ["id"],
        },
      ],

      limit: 3 - postByTopics.length,
      order: Sequelize.literal("RAND()"),
    });

    allPosts = [...morePosts, ...postByTopics];

    const followingIds = await usersService.getUserFollowingIds(currentUser);

    const postVisible = allPosts.filter((post) =>
      this.canUserViewPost(post, currentUser, followingIds)
    );

    return this.handleLikeAndBookmarkFlags(postVisible, currentUser);
  }
  // Các method create, update, remove giữ nguyên...
  async create(thumnailPath, data, currentUser) {
    if (!currentUser) throw new Error("you must be logged");

    const updateData = {};
    if (thumnailPath) {
      updateData.thumnail = thumnailPath?.path.replace(/\\/g, "/");
    }

    if (data.publish_at) {
      updateData.publish_at = Date.now();
    }

    const { topics, ...remain } = data;
    const newData = { ...updateData, ...remain };

    const baseSlug = slugify(newData.title, { lower: true, strict: true });
    let slug = baseSlug;
    let counter = 1;

    while (await Post.findOne({ where: { slug } })) {
      slug = `${baseSlug} - ${counter++}`;
    }

    const post = await Post.create({
      ...newData,
      slug,
      user_id: currentUser.id,
    });
    const newTopics = JSON.parse(topics);
    await Promise.all(
      newTopics.map(async (item) => {
        const { topic, created } = await topicService.findOrCreate(item);
        if (!created) {
          topic.posts_count += 1;
          await topic.save();
        }

        await post.addTopic(topic.id);
      })
    );
    currentUser.posts_count = currentUser.posts_count + 1;
    await currentUser.save();
    return post;
  }

  async update(id, data) {
    try {
      await Post.update(data, {
        where: { id },
      });
      return await Post.findByPk(id);
    } catch (error) {
      console.error("Error in update:", error);
      throw error;
    }
  }

  async remove(id) {
    try {
      const post = await Post.destroy({
        where: { id },
      });
      return post;
    } catch (error) {
      console.error("Error in remove:", error);
      throw error;
    }
  }
}

module.exports = new PostsService();
