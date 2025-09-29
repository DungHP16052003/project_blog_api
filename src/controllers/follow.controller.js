const followService = require("@/services/follow.service");
const response = require("@/utils/response");

exports.follow = async (req, res) => {
  try {
    const { followedId } = req.body;
    const followingId = req.user.id;

    // Validation
    if (!followedId) {
      return response.error(res, 400, "followedId is required");
    }

    if (followedId == followingId) {
      return response.error(res, 400, "Cannot follow yourself");
    }

    const result = await followService.followUser(followedId, followingId);
    response.success(res, 201, result);
  } catch (error) {
    console.error("Follow error:", error);
    response.error(res, 400, error.message);
  }
};

exports.unfollow = async (req, res) => {
  try {
    const { followedId } = req.body;
    const followingId = req.user.id;

    if (!followedId) {
      return response.error(res, 400, "followedId is required");
    }

    const result = await followService.unfollowUser(followedId, followingId);
    response.success(res, 200, result);
  } catch (error) {
    console.error("Unfollow error:", error);
    response.error(res, 400, error.message);
  }
};

exports.followers = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return response.error(res, 400, "userId is required");
    }

    const followers = await followService.getFollowers(userId);
    response.success(res, 200, {
      count: followers.length,
      followers: followers,
    });
  } catch (error) {
    console.error("Get followers error:", error);
    response.error(res, 400, error.message);
  }
};

exports.following = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return response.error(res, 400, "userId is required");
    }

    const following = await followService.getFollowing(userId);
    response.success(res, 200, {
      count: following.length,
      following: following,
    });
  } catch (error) {
    console.error("Get following error:", error);
    response.error(res, 400, error.message);
  }
};

exports.checkFollow = async (req, res) => {
  try {
    const { followedId } = req.params;
    const followingId = req.user.id;

    if (!followedId) {
      return response.error(res, 400, "followedId is required");
    }

    const isFollowing = await followService.isFollow(followedId, followingId);
    response.success(res, 200, {
      isFollowing: isFollowing,
    });
  } catch (error) {
    console.error("Check follow error:", error);
    response.error(res, 400, error.message);
  }
};

exports.followStats = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return response.error(res, 400, "userId is required");
    }

    const stats = await followService.getFollowStats(userId);
    response.success(res, 200, stats);
  } catch (error) {
    console.error("Get follow stats error:", error);
    response.error(res, 400, error.message);
  }
};
