const profileService = require("@/services/profile.service");
const response = require("@/utils/response");

exports.getProfileByUserName = async (req, res) => {
  try {
    const result = await profileService.getProfileByUserName(
      req.params.username,
      req.user
    );
    response.success(res, 200, result);
  } catch (error) {
    response.error(res, 400, error.message);
  }
};

exports.editProfile = async (req, res) => {
  console.log("Route hit:", req.method, req.originalUrl);
  console.log("Params:", req.params);
  console.log("User:", req.user);
  try {
    const result = await profileService.editProfile(
      req.files,
      req.body,
      req.user
    );
    response.success(res, 200, result);
  } catch (error) {
    response.error(res, 400, error.message);
  }
};
