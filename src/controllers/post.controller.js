// post.controller.js - SỬA ĐỔI
const postsService = require("@/services/post.service");
const response = require("@/utils/response");
const throwError = require("@/utils/throwError");

exports.getAllPosts = async (req, res) => {
  try {
    console.log(req.user);

    const post = await postsService.getAll(req.user);
    response.success(res, 200, post);
  } catch (error) {
    console.error("Error in getAllPosts:", error);
    response.error(res, 500, "Lỗi khi lấy danh sách posts");
  }
};

exports.getListByTopicId = async (req, res) => {
  try {
    const post = await postsService.getListByTopicId(
      req.user,
      req.params.topic_id
    );
    response.success(res, 200, post);
  } catch (error) {
    console.log(error);
    response.error(res, 500, "Lỗi khi lấy posts theo topic");
  }
};

exports.getBySlug = async (req, res) => {
  try {
    const posts = await postsService.getBySlug(req.params.slug, req.user);
    response.success(res, 200, posts);
  } catch (error) {
    response.error(res, 400, error.message);
  }
};

exports.getByUserId = async (req, res) => {
  try {
    const posts = await postsService.getByUserId(req.params.user_id, req.user);
    response.success(res, 200, posts);
  } catch (error) {
    response.error(res, 500, "Lỗi khi lấy posts của user");
  }
};

exports.getListMyPost = async (req, res) => {
  try {
    const posts = await postsService.getListMyPost(req.user);
    response.success(res, 200, posts);
  } catch (error) {
    response.error(res, 400, error.message);
  }
};

exports.getRelatedPosts = async (req, res) => {
  try {
    const posts = await postsService.getRelatedPosts(
      req.params.postId,
      req.user
    );
    response.success(res, 200, posts);
  } catch (error) {
    response.error(res, 400, error.message);
  }
};

exports.getBookmarkedPosts = async (req, res) => {
  try {
    console.log("Getting bookmarks for user:", req.user?.id); // Debug log

    if (!req.user) {
      return response.error(res, 401, "Bạn cần đăng nhập");
    }

    const posts = await postsService.getBookMarkPost(req.user);
    response.success(res, 200, posts);
  } catch (error) {
    console.error("Controller error:", error.message);
    response.error(res, 500, error.message || "Lỗi khi lấy danh sách bookmark");
  }
};
// ✅ SỬA: toggleLike - trả về đúng format
exports.toggleLike = async (req, res) => {
  try {
    const result = await postsService.toggleLike(req.user, req.params.postId);

    // ✅ QUAN TRỌNG: Trả về đúng format mà frontend expect
    response.success(res, 200, {
      success: true,
      data: result.isLiked, // PostCard expect boolean trong result.data
      isLiked: result.isLiked,
      likesCount: result.likesCount,
      postId: result.postId,
    });
  } catch (error) {
    console.error("Error in toggleLike:", error);
    response.error(res, 500, error.message || "Lỗi khi thực hiện like");
  }
};

exports.toggleBookmark = async (req, res) => {
  try {
    const result = await postsService.toggleBookmark(
      req.user,
      req.params.postId
    );

    response.success(res, 200, {
      success: true,
      data: result.isBookmarked,
      isBookmarked: result.isBookmarked,
      postId: result.postId,
    });
  } catch (error) {
    console.error("Error in toggleBookmark:", error);
    response.error(res, 500, error.message || "Lỗi khi thực hiện bookmark");
  }
};

exports.create = async (req, res) => {
  try {
    const post = await postsService.create(req.file, req.body, req.user);
    response.success(res, 200, post);
  } catch (error) {
    response.error(res, 400, "Lỗi khi tạo post");
  }
};

exports.update = async (req, res) => {
  try {
    const post = await postsService.update(req.params.id, req.body);

    if (!post) throwError(404, "Not Found.");

    response.success(res, 201, post);
  } catch (error) {
    console.error("Error in update:", error);
    response.error(res, 500, "Lỗi khi cập nhật post");
  }
};

exports.destroy = async (req, res) => {
  try {
    const result = await postsService.remove(req.params.id);

    if (!result) throwError(404, "Not Found.");

    response.success(res, 204);
  } catch (error) {
    console.error("Error in destroy:", error);
    response.error(res, 500, "Lỗi khi xóa post");
  }
};
