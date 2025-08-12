const express = require("express");
const bookmarkController = require("@/controllers/bookmarks.controller");

const router = express.Router();

router.post("/:postId", bookmarkController.create);

module.exports = router;
