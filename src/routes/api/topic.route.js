const express = require("express");
const topicsController = require("@/controllers/topic.controller");

const router = express.Router();

router.get("/", topicsController.getList);
router.get("/:slug", topicsController.getBySlug);
router.get("/:slug/posts", topicsController.getPostsBySlug);
router.get("/id/:id", topicsController.getOne);
router.post("/", topicsController.create);
router.put("/:id", topicsController.update);
router.patch("/:id", topicsController.update);
router.delete("/:id", topicsController.destroy);

module.exports = router;
