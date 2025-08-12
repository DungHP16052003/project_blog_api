const path = require("path");

const ejs = require("ejs");

async function loadEmail(template, userId) {
  const emailPath = path.join(__dirname, "..", "emails", `${template}.ejs`);

  try {
    const html = await ejs.renderFile(emailPath, userId);
    console.log(html);
    return html;
  } catch (error) {
    console.log(error);
  }
}

module.exports = loadEmail;
