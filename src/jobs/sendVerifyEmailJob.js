const transporter = require("@/config/mailer");
const loadEmail = require("@/utils/loadEmail");
const { User } = require("@/models");
const jwtService = require("@/services/jwt.service");
const { where } = require("sequelize");

async function sendVerifyEmailJob(jobs) {
  const { userId } = JSON.parse(jobs.payload);

  const user = await User.findOne({
    where: {
      id: userId,
    },
  });

  const token = jwtService.generateAccessToken(userId, {
    expiresIn: 60 * 60 * 12,
  });

  // const CLIENT_URL = process.env.CLIENT_URL;
  // const verifyUrl = `${CLIENT_URL}/admin/verify-email?token=${token}`;
  const template = await loadEmail("auth/verification", userId);

  await transporter.sendMail({
    from: "dunghaf8202@fullstack.edu.vn",
    subject: "Verification email",
    to: user.email,
    html: template,
  });
}
module.exports = sendVerifyEmailJob;
