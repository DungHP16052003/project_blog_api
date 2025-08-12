require("module-alias/register");

// Cấu hình alias
const moduleAlias = require("module-alias");
moduleAlias.addAlias("@", __dirname + "/src");

require("dotenv").config();
const express = require("express");
const router = require("@/routes/api");
const cors = require("cors");

const notFoundHandler = require("@/middlewares/notFoundHandler");
const errorsHandler = require("@/middlewares/errorHandler");
const handlePagination = require("@/middlewares/handlePagination");

const app = express();
const path = require("path");

//Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use("/api/v1/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // ĐÃ SỬA

app.use(handlePagination);

app.use("/api/v1", router);

//Error Handler
app.use(notFoundHandler);
app.use(errorsHandler);

app.listen(3000, () => {
  console.log("server running on port 3000");
});
