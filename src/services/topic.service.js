const { Topic, Post, User, Tag } = require("@/models/index");
const { Op } = require("sequelize");
const { default: slugify } = require("slugify");

class TopicsService {
  async getAll(page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;

      const { rows: items, count: total } = await Topic.findAndCountAll({
        include: [
          {
            model: Post,
            as: "posts",
            required: false,
          },
        ],
        limit,
        offset,
        distinct: true,
      });

      return { items, total };
    } catch (error) {
      console.error("Error in TopicsService.getAll:", error);
      throw error;
    }
  }

  async getById(id) {
    try {
      const topic = await Topic.findOne({
        where: { id },
        include: [
          {
            model: Post,
            as: "posts",
            required: false,
          },
        ],
      });
      return topic;
    } catch (error) {
      console.error("Error in TopicsService.getById:", error);
      throw error;
    }
  }

  async getBySlug(slug) {
    try {
      const topic = await Topic.findOne({
        where: { slug },
        include: [
          {
            model: Post,
            as: "posts",
            required: false,
          },
        ],
      });
      return topic;
    } catch (error) {
      console.error("Error in TopicsService.getBySlug:", error);
      throw new Error("Slug không hợp lệ");
    }
  }

  async getPostsByTopicId(topicId) {
    try {
      const posts = await Post.findAll({
        where: { topic_id: topicId },
        include: [
          {
            model: User,
            as: "user",
            attributes: ["id", "username", "avatar"],
          },
          {
            model: Tag,
            as: "tags",
            through: { attributes: [] }, // Bỏ bảng trung gian post_tag
          },
        ],
        order: [["created_at", "DESC"]],
      });

      return posts;
    } catch (error) {
      console.error("Error in TopicsService.getPostsByTopicId:", error);
      throw error;
    }
  }

  async create(data) {
    try {
      const topic = await Topic.create(data);
      return topic;
    } catch (error) {
      console.error("Error in TopicsService.create:", error);
      throw error;
    }
  }

  async findOrCreate(name) {
    const baseSlug = slugify(name, { lower: true, strict: true });
    let slug = baseSlug;
    let counter = 1;

    while (await Topic.findOne({ where: { slug } })) {
      slug = `${baseSlug} - ${counter++}`;
    }

    const [topic, created] = await Topic.findOrCreate({
      where: { name },
      default: {
        name,
        slug,
        image: faker.image.urlPicsumPhotos(),
        description: faker.lorem.sentence(),
        posts_count: 0,
      },
    });

    return { topic, created };
  }

  async update(id, data) {
    try {
      await Topic.update(data, {
        where: { id },
      });
      return await Topic.findByPk(id);
    } catch (error) {
      console.error("Error in TopicsService.update:", error);
      throw error;
    }
  }

  async remove(id) {
    try {
      await Topic.destroy({ where: { id } });
      return null;
    } catch (error) {
      console.error("Error in TopicsService.remove:", error);
      throw error;
    }
  }
}

module.exports = new TopicsService();
