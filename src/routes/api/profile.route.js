const express = require("express");
const profileController = require("../../controllers/profile.controller");
const addResourceLoaders = require("@/utils/addResourceLoaders");
const checkAuth = require("@/middlewares/checkAuth");
const upload = require("@/middlewares/uploads");
const router = express.Router();

addResourceLoaders(router, ["user"]);

router.get("/:username", checkAuth, profileController.getProfileByUserName);
router.put(
  "/:username/edit",
  checkAuth,
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "cover_image", maxCount: 1 },
  ]),
  profileController.editProfile
);
module.exports = router;
