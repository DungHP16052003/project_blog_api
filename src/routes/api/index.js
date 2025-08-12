const express = require("express");
const router = express.Router({ mergeParams: true });

const commentRouter = require("./comment.route");
const postRouter = require("./post.route");
const topicRouter = require("./topic.route");
const authRouter = require("./auth.route");
const bookmarkRouter = require("./bookmark.route");
const usersRouter = require("./user.route");

router.use("/users", usersRouter);
router.use("/auth", authRouter);

router.use("/topics", topicRouter);
router.use("/bookmarks", bookmarkRouter);

//Route cho posts và các thành phần con
router.use("/posts", postRouter);
// router.use("/posts/:slug/comments", commentRouter);
router.use("/comments", commentRouter);

module.exports = router;
