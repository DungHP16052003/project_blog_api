const { User, Post, Follow, Like } = require("@/models/index");
const { Sequelize, Op } = require("sequelize");

class ProfileService {
  canUserViewProfile(currentUser, targetUser, followingIds = []) {
    const profileVisibility = this.getUserProfileVisibility(targetUser);

    if (!currentUser) {
      return {
        canView: profileVisibility === "public",
        type: profileVisibility,
      };
    }

    if (targetUser.id === currentUser.id) {
      return {
        canView: true,
        type: "self",
      };
    }

    if (profileVisibility === "public") {
      return {
        canView: true,
        type: "public",
      };
    }

    if (profileVisibility === "followers") {
      return {
        canView: followingIds.includes(currentUser.id),
        type: "followers",
      };
    }

    if (profileVisibility === "private") {
      return {
        canView: false,
        type: "private",
      };
    }

    return {
      canView: false,
      type: "unknown",
    };
  }

  async getProfileByUserName(username, currentUser = null) {
    try {
      const cleanUsername = username.trim();

      const user = await User.findOne({
        where: { username: cleanUsername },
        include: [
          {
            model: User,
            as: "followers",
            attributes: ["id", "username"],
          },
        ],
      });

      if (!user) {
        throw new Error("User does not exist");
      }

      const postsCount = await Post.count({
        where: { user_id: user.id },
      });

      // 2. Followers (người theo dõi mình)
      const followersCount = await Follow.count({
        where: { following_id: user.id },
      });

      // 3. Following (mình theo dõi người khác)
      const followingCount = await Follow.count({
        where: { followed_id: user.id },
      });

      // 4. Likes (tổng số like tất cả bài viết của user)
      const likesCount = await Like.count({
        where: {
          likeable_type: "Post",
          likeable_id: {
            [Op.in]: Sequelize.literal(
              `(SELECT id FROM posts WHERE user_id = ${user.id})`
            ),
          },
        },
      });

      const followerIds = user.followers.map((item) => item.id);
      const result = this.canUserViewProfile(currentUser, user, followerIds);

      if (!result.canView) {
        return {
          id: user.id,
          username: user.username,
          title: user.title,
          avatar: user.avatar,
          fullname: user.fullname,
          canView: false,
          type: result.type,
          posts_count: postsCount,
          followers_count: followersCount,
          following_count: followingCount,
          likes: likesCount,
        };
      }

      // =========================
      // 🔹 Trả về profile đầy đủ
      // =========================
      return {
        id: user.id,
        username: user.username,
        title: user.title,
        avatar: user.avatar,
        fullname: user.fullname,
        about: user.about,
        created_at: user.createdAt,
        posts_count: postsCount,
        followers_count: followersCount,
        following_count: followingCount,
        likes: likesCount,
      };
    } catch (error) {
      throw error;
    }
  }

  getUserProfileVisibility(user) {
    try {
      if (user.settings && user.settings.data) {
        const settingsData = JSON.parse(user.settings.data);
        return settingsData.profileVisibility || "public";
      }
      return "public";
    } catch (error) {
      console.log("Error parsing user settings:", error);
      return "public";
    }
  }

  async editProfile(avatarCoverImage, data, currentUser) {
    if (!currentUser) throw new Error("You must be logged to edit");
    const updateProfile = {};
    if (avatarCoverImage) {
      if (avatarCoverImage.avatar?.[0].path != null)
        updateProfile.avatar = avatarCoverImage.avatar?.[0].path.replace(
          "/\\/g",
          "/"
        );
      if (avatarCoverImage.cover_image?.[0].path != null)
        updateProfile.cover_image =
          avatarCoverImage.cover_image?.[0].path.replace("/\\/g", "/");
    }

    const newProfile = { ...updateProfile, ...data };
    try {
      return await currentUser.update(newProfile);
    } catch (error) {
      throw new Error(error);
    }
  }
}

module.exports = new ProfileService();
