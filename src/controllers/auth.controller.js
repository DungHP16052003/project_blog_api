const authService = require("@/services/auth.service");
const bcrypt = require("bcrypt");
const response = require("@/utils/response");
const throwError = require("@/utils/throwError");
const queue = require("@/utils/queue");
const { User, Queue } = require("@/models");
const { where } = require("sequelize");

const register = async (req, res) => {
  try {
    const { userId, token } = await authService.register(req.body);

    await queue.dispatch("sendVerifyEmailJob", { userId });

    response.success(res, 200, token);
  } catch (error) {
    response.error(res, 400, error.message);
  }
};

const login = async (req, res) => {
  try {
    const tokenData = await authService.login(
      req.body.email,
      req.body.password
    );
    response.success(res, 200, tokenData);
  } catch (error) {
    response.success(res, 401, error.message);
  }
};

const me = async (req, res) => {
  response.success(res, 200, req.user);
};
const refreshToken = async (req, res) => {
  try {
    const tokenData = await authService.refreshAccessToken(
      req.body.refresh_token
    );
    response.success(res, 200, tokenData);
  } catch (error) {
    response.error(res, 403, error.message);
  }
};

const forgotPassword = async (req, res) => {
  try {
    await authService.forgotPassword(req.body.email);
    res.status(201).send("");
  } catch (error) {
    throw new Error("email không hợp lệ");
  }
};

const resetPassword = async (req, res) => {
  try {
    await authService.resetPassword(req.body);
    res.status(200).send("");
  } catch (error) {
    throw new Error(error);
  }
};

const verifyEmail = async (req, res) => {
  try {
    const result = await authService.verifyEmail(req.query.token);
    if (result === verified) {
      return res.json({
        status: true,
      });
    }
    res.status(201).send("");
  } catch (error) {
    throw new Error("token không hợp lệ");
  }
};

const verifyToken = async (req, res) => {
  try {
    const result = await authService.verifyToken(req.query.token);
    res.status(201).json({
      data: result,
    });
  } catch (error) {
    throw new Error("token không hợp lệ");
  }
};
module.exports = {
  register,
  login,
  me,
  refreshToken,
  forgotPassword,
  resetPassword,
  verifyEmail,
  verifyToken,
};
