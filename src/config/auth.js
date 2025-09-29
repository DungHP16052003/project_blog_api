module.exports = {
  JWT_SECRET:
    process.env.JWT_SECRET ||
    "835fb85dbd6a6e937479de267dccc88dc31c3b80757301a109d9d3b79427b783",
  JWT_EXPIRES_IN: parseInt(process.env.JWT_EXPIRES_IN) || 86400, // 24 giờ = 86400 giây
  REFRESH_TOKEN_EXPIRES_IN:
    parseInt(process.env.REFRESH_TOKEN_EXPIRES_IN) || 30 * 24 * 60 * 60,
  TOKEN_TYPE: process.env.TOKEN_TYPE || "Bearer",
};
