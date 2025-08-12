const { Comment, Post, Like, User } = require("@/models/index");
const { where, Op } = require("sequelize");
const likesService = require("@/services/like.service ");

class CommentsService {
  async getAll() {
    const items = await Comment.findAll({ include: Post });
    return { items };
  }

  async getCommentPost(postId, currentUser) {
    const comment = await Comment.findAll({
      where: {
        post_id: postId,
        // parent_id: null,
        deleted_at: null,
      },
      attributes: [
        "id",
        "user_id",
        "post_id",
        "parent_id",
        "content",
        "like_count",
        "updated_at",
        "deleted_at",
        "created_at",
      ],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "avatar", "first_name", "last_name", "email"],
        },
        {
          model: Comment,
          as: "replies",
          where: { deleted_at: null },
          required: false,
          attributes: [
            "id",
            "user_id",
            "post_id",
            "parent_id",
            "content",
            "like_count",
            "updated_at",
            "deleted_at",
            "created_at",
          ],
          include: [
            {
              model: User,
              as: "user",
              attributes: ["id", "avatar", "first_name", "last_name", "email"],
            },
          ],
        },
      ],
    });
    return this.likeCommentFlags(comment, currentUser);
  }

  likeCommentFlags = async (comments, currentUser) => {
    if (!currentUser) return comments;

    const allComments = [];
    comments.forEach((comment) => {
      allComments.push(comment);
      if (comment.replies && comment.replies.length > 0) {
        allComments.push(...comment.replies);
      }
    });

    const commentIds = allComments.map((comment) => comment.id);

    const likes = await likesService.getAll("Comment", commentIds);

    const currentUserLikes = new Set();
    likes.forEach((like) => {
      if (like.user_id === currentUser.id) {
        currentUserLikes.add(like.likeable_id);
      }
    });

    const withLikeFlag = comments.map((comment) => {
      const commentJSON = comment.toJSON();
      commentJSON.is_like = currentUserLikes.has(comment.id);

      if (commentJSON.replies && commentJSON.replies.length > 0) {
        commentJSON.replies = commentJSON.replies.map((reply) => ({
          ...reply,
          is_like: currentUserLikes.has(reply.id),
        }));
      }

      return commentJSON;
    });

    return withLikeFlag;
  };

  async toggleLikeCommment(commentId, currentUser) {
    if (!currentUser) throw new Error("bạn phải đăng nhập");
    const [like, created] = await Like.findOrCreate({
      where: {
        likeable_id: commentId,
        user_id: currentUser.id,
        likeable_type: "Comment",
      },
    });

    const comment = await Comment.findByPk(commentId);

    if (!comment) throw new Error("Comment not found");

    if (!created) {
      await like.destroy();
      comment.like_count = Math.max(0, (comment.like_count ?? 0) - 1);
      await comment.save();
      return false;
    }
    comment.like_count = (comment.like_count ?? 0) + 1;
    await comment.save();
    return true;
  }
  async getById(id) {
    const comment = await Comment.findOne({ where: { id }, include: Post });
    console.log(comment);
    return comment;
  }

  async create(user, body) {
    const data = {
      user_id: user.id,
      post_id: body.post_id,
      content: body.content,
      parent_id: body.parent_id || null,
    };

    const comment = await Comment.create(data);

    // Lấy lại comment kèm user
    const fullComment = await Comment.findByPk(comment.id, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "first_name", "last_name", "username", "avatar"],
        },
      ],
    });

    return fullComment;
  }

  async update(id, data) {
    await Comment.update(data, {
      where: { id },
    });
    const updatedComment = await Comment.findByPk(id);
    return updatedComment;
  }

  async remove(id) {
    const comment = await Comment.destroy({ where: { id } });
    return comment;
  }
}

module.exports = new CommentsService();
