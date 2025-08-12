const express = require("express");
const authController = require("@/controllers/auth.controller");
const checkAuth = require("@/middlewares/checkAuth");

const router = express.Router();

router.get("/me", checkAuth, authController.me);
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/refresh", authController.refreshToken);
router.post("/forgot", authController.forgotPassword);
router.post("/reset", authController.resetPassword);
router.post("/verify-email", authController.verifyEmail);
router.get("/verify-token", authController.verifyToken);

module.exports = router;
