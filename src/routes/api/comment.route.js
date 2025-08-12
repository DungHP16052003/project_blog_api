const express = require("express");
const commentsController = require("../../controllers/comment.controller");
const checkAuth = require("@/middlewares/checkAuth");

const router = express.Router();

router.get("/", commentsController.getList);
router.get("/:id", commentsController.getOne);
router.get("/post/:postId", checkAuth, commentsController.getCommentPost);
router.post("/", checkAuth, commentsController.create);
router.post(
  "/:commentId/like",
  checkAuth,
  commentsController.toggleLikeComment
);
router.put("/:id", checkAuth, commentsController.update);
router.patch("/:id", checkAuth, commentsController.update);
router.delete("/:id", checkAuth, commentsController.destroy);

module.exports = router;
