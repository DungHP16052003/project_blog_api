const express = require("express");
const userController = require("@/controllers/user.controller");
const addResourceLoaders = require("@/utils/addResourceLoaders");
const checkAuth = require("@/middlewares/checkAuth");
const router = express.Router();

addResourceLoaders(router, ["user"]);

router.get("/:username", checkAuth, userController.getUserByUsername);

module.exports = router;
