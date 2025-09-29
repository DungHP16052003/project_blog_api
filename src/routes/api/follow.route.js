const express = require("express");
const followController = require("@/controllers/follow.controller");
const authJWT = require("@/middlewares/authJWT");

const router = express.Router();

router.post("/follow", authJWT, followController.follow);
router.post("/unfollow", authJWT, followController.unfollow);
router.get("/followers/:userId", followController.followers);
router.get("/following/:userId", followController.following);
router.get("/check/:followedId", authJWT, followController.checkFollow);
router.get("/stats/:userId", followController.followStats);

module.exports = router;
