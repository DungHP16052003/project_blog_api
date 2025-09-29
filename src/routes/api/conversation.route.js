const express = require("express");
const conversationController = require("@/controllers/conversation.controller");
const checkAuth = require("@/middlewares/checkAuth");

const router = express.Router();

router.get("/", checkAuth, conversationController.getConversations);

module.exports = router;
