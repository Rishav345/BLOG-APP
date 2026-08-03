const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const { authenticateUser } = require("./middleware/auth");

const Blog = require("./models/blog");

//Routers
const userRoutes = require("./routes/user");
const blogRoutes = require("./routes/blog");

const app = express();
const PORT = 8000;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
mongoose.connect("mongodb://127.0.0.1:27017/BLOG-APP").then((e) => {
  console.log("connected");
});

app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(authenticateUser("token"));
app.use(express.static("public"));

app.get("/", async (req, res) => {
  const allBlogs = await Blog.find({});
  return res.render("home", {
    user: req.user,
    blogs: allBlogs,
  });
});
app.use("/user", userRoutes);
app.use("/blog", blogRoutes);

app.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
