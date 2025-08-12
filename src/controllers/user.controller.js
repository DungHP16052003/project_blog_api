const userService = require("@/services/user.service");
const response = require("@/utils/response");

exports.getUserByUsername = async (req, res) => {
  try {
    const user = await userService.getUserByUsername(
      req.params.username,
      req.user
    );
    response.success(res, 200, user);
  } catch (error) {
    throw new Error("lõi xảy ra");
  }
};
