const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "hoangdungvt.nq03@gmail.com",
    pass: "xvqg vtyx hspt gqhj",
  },
});

module.exports = transporter;
