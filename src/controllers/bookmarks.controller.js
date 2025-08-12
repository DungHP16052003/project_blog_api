const bookmarkservice = require("@/services/bookmarks.service");
const response = require("@/utils/response");
const throwError = require("@/utils/throwError");

exports.create = async (req, res) => {
  try {
    const bookmark = await bookmarkservice.toggleBookmark(
      req.user,
      +req.params.postId
    );
    response.success(res, 201, bookmark);
  } catch (error) {
    console.error("Error in create:", error);
    response.error(res, 500, "Lỗi khi tạo post");
  }
};
