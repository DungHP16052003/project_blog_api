const conversationService = require("@/services/conversation.service");
const response = require("@/utils/response");
const throwError = require("@/utils/throwError");

exports.getConversations = async (req, res) => {
  console.log("getConversations called");
  console.log("User ID:", req.user?.id);

  try {
    // Kiểm tra user tồn tại
    if (!req.user || !req.user.id) {
      return response.error(res, 401, "User không được xác thực");
    }

    console.log("User ID:", req.user.id);
    const conversations = await conversationService.getAll(req.user.id);
    response.success(res, 200, conversations);
  } catch (error) {
    console.error("Error getting conversations:", error);
    response.error(res, 500, "Lỗi khi lấy danh sách conversation");
  }
};

// exports.getListByTopicId = async (req, res) => {
//   try {
//     const post = await postsService.getListByTopicId(
//       req.user,
//       req.params.topic_id
//     );
//     response.success(res, 200, post);
//   } catch (error) {
//     console.log(error);
//     response.error(res, 500, "Lỗi khi lấy posts theo topic");
//   }
// };

// exports.getBySlug = async (req, res) => {
//   try {
//     const posts = await postsService.getBySlug(req.params.slug, req.user);
//     response.success(res, 200, posts);
//   } catch (error) {
//     response.error(res, 400, error.message);
//   }
// };

// exports.getByUsername = async (req, res) => {
//   try {
//     const username = req.params.username;
//     const currentUser = req.user || null;
//     const posts = await postsService.getByUsername(username, currentUser);

//     response.success(res, 200, posts);
//   } catch (error) {
//     response.error(res, 500, "Lỗi khi lấy posts của user");
//   }
// };

// exports.getListMyPost = async (req, res) => {
//   try {
//     const posts = await postsService.getListMyPost(req.user);
//     response.success(res, 200, posts);
//   } catch (error) {
//     response.error(res, 400, error.message);
//   }
// };

// exports.getRelatedPosts = async (req, res) => {
//   try {
//     const posts = await postsService.getRelatedPosts(
//       req.params.postId,
//       req.user
//     );
//     response.success(res, 200, posts);
//   } catch (error) {
//     response.error(res, 400, error.message);
//   }
// };

// exports.getListByUserId = async (req, res) => {
//   try {
//     console.log("Controller - req.user:", req.user);

//     const posts = await postsService.getBookmarkedPostsByUser(req.user);
//     response.success(res, 200, posts);
//   } catch (err) {
//     response.error(res, 400, err.message);
//   }
// };
// // ✅ SỬA: toggleLike - trả về đúng format
// exports.toggleLike = async (req, res) => {
//   try {
//     const result = await postsService.toggleLike(req.user, req.params.postId);

//     // ✅ QUAN TRỌNG: Trả về đúng format mà frontend expect
//     response.success(res, 200, {
//       success: true,
//       data: result.isLiked, // PostCard expect boolean trong result.data
//       isLiked: result.isLiked,
//       likesCount: result.likesCount,
//       postId: result.postId,
//     });
//   } catch (error) {
//     console.error("Error in toggleLike:", error);
//     response.error(res, 500, error.message || "Lỗi khi thực hiện like");
//   }
// };

// exports.toggleBookmark = async (req, res) => {
//   try {
//     const result = await postsService.toggleBookmark(
//       req.user,
//       req.params.postId
//     );

//     response.success(res, 200, {
//       success: true,
//       data: result.isBookmarked,
//       isBookmarked: result.isBookmarked,
//       postId: result.postId,
//     });
//   } catch (error) {
//     console.error("Error in toggleBookmark:", error);
//     response.error(res, 500, error.message || "Lỗi khi thực hiện bookmark");
//   }
// };

// exports.create = async (req, res) => {
//   try {
//     const post = await postsService.create(req.file, req.body, req.user);
//     response.success(res, 200, post);
//   } catch (error) {
//     response.error(res, 400, "Lỗi khi tạo post");
//   }
// };

// exports.update = async (req, res) => {
//   try {
//     const post = await postsService.update(req.params.id, req.body);

//     if (!post) throwError(404, "Not Found.");

//     response.success(res, 201, post);
//   } catch (error) {
//     console.error("Error in update:", error);
//     response.error(res, 500, "Lỗi khi cập nhật post");
//   }
// };

// exports.destroy = async (req, res) => {
//   try {
//     const result = await postsService.remove(req.params.id);

//     if (!result) throwError(404, "Not Found.");

//     response.success(res, 204);
//   } catch (error) {
//     console.error("Error in destroy:", error);
//     response.error(res, 500, "Lỗi khi xóa post");
//   }
// };
