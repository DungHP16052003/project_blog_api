const { Follow, User } = require("@/models/index");

class FollowService {
  async followUser(followedId, followingId) {
    try {
      // Kiểm tra đã follow chưa
      const exists = await Follow.findOne({
        where: {
          following_id: followingId, // Người đang follow
          followed_id: followedId, // Người được follow
        },
      });

      if (exists) {
        throw new Error("Already followed this user");
      }

      // Tạo follow record - ✅ FIXED: Bỏ "where", thêm "await"
      const follow = await Follow.create({
        following_id: followingId, // Người đang follow
        followed_id: followedId, // Người được follow
      });

      return {
        success: true,
        message: "Followed successfully",
        data: follow,
      };
    } catch (error) {
      throw error;
    }
  }

  async unfollowUser(followedId, followingId) {
    try {
      // ✅ FIXED: Thêm "await"
      const deletedCount = await Follow.destroy({
        where: {
          following_id: followingId,
          followed_id: followedId,
        },
      });

      if (deletedCount === 0) {
        throw new Error("Not following this user");
      }

      return {
        success: true,
        message: "Unfollowed successfully",
      };
    } catch (error) {
      throw error;
    }
  }

  async getFollowers(userId) {
    try {
      return await Follow.findAll({
        where: { followed_id: userId },
        include: [
          {
            model: User,
            as: "follower", // Người đang follow
            attributes: ["id", "username", "email", "avatar"],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  }

  async getFollowing(userId) {
    try {
      return await Follow.findAll({
        where: { following_id: userId },
        include: [
          {
            model: User,
            as: "followed", // Người được follow
            attributes: ["id", "username", "email", "avatar"],
          },
        ],
      });
    } catch (error) {
      throw error;
    }
  }

  async isFollow(followedId, followingId) {
    try {
      const follow = await Follow.findOne({
        where: {
          following_id: followingId,
          followed_id: followedId,
        },
      });
      return !!follow;
    } catch (error) {
      throw error;
    }
  }

  async getFollowStats(userId) {
    try {
      const followersCount = await Follow.count({
        where: { followed_id: userId },
      });

      const followingCount = await Follow.count({
        where: { following_id: userId },
      });

      return {
        followers: followersCount,
        following: followingCount,
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = new FollowService();
