const commentsService = require("@/services/comment.service");

const response = require("@/utils/response");
const throwError = require("@/utils/throwError");

const getList = async (req, res) => {
  const comments = await commentsService.getAll();
  response.success(res, 200, comments);
};

const toggleLikeComment = async (req, res) => {
  try {
    const comments = await commentsService.toggleLikeCommment(
      req.params.commentId,
      req.user
    );
    response.success(res, 200, comments);
  } catch (error) {
    throw error;
  }
};

const getCommentPost = async (req, res) => {
  const comment = await commentsService.getCommentPost(
    req.params.postId,
    req.user
  );
  response.success(res, 200, comment);
};
const getOne = async (req, res) => {
  const comment = await commentsService.getById(req.params.id);

  if (!comment) throwError(404, "Not Found.");

  response.success(res, 200, comment);
};

const create = async (req, res) => {
  const comment = await commentsService.create(req.user, req.body);
  response.success(res, 201, comment);
};

const update = async (req, res) => {
  const comment = await commentsService.update(req.params.id, req.body);

  if (!comment) throwError(404, "Not Found.");

  response.success(res, 201, comment);
};

const destroy = async (req, res) => {
  const result = await commentsService.remove(req.params.id);

  if (!result) throwError(404, "Not Found.");

  response.success(res, 204);
};

module.exports = {
  getList,
  getCommentPost,
  getOne,
  toggleLikeComment,
  create,
  update,
  destroy,
};
