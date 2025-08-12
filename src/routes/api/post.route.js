// routes/post.routes.js - THÊM route bookmark
const express = require("express");
const postsController = require("@/controllers/post.controller");
const checkAuth = require("@/middlewares/checkAuth");

const router = express.Router();

router.get("/", checkAuth, postsController.getAllPosts); //1
router.get("/topic/:topic_id", checkAuth, postsController.getListByTopicId);
router.get("/user/:userId", checkAuth, postsController.getByUserId);
router.get("/user/bookmarks", checkAuth, postsController.getBookmarkedPosts);
router.get("/slug/:slug", postsController.getBySlug);
router.get("/me", checkAuth, postsController.getListMyPost); //2
router.post("/:postId/like", checkAuth, postsController.toggleLike);
router.post("/:postId/bookmark", checkAuth, postsController.toggleBookmark);
router.post("/:postId/related ", checkAuth, postsController.getRelatedPosts);
router.post("/", checkAuth, postsController.create);
router.put("/:id", postsController.update);
router.patch("/:id", postsController.update);
router.delete("/:id", postsController.destroy);

module.exports = router;
