const { Router } = require("express");
const multer = require("multer");
const path = require("path");
const router = Router();
const Blog = require("../models/blog");
const user = require("../models/user");
const Comment = require("../models/comment");

router.get("/addblog", (req, res) => {
  res.render("addBlog", {
    user: req.user,
  });
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve("./public/uploads"));
  },
  filename: function (req, file, cb) {
    const filename = `${Date.now()}-${file.originalname}`;
    cb(null, filename);
  },
});

const upload = multer({ storage: storage });

router.post("/", upload.single("coverImg"), async (req, res) => {
  const { body, title } = req.body;
  const blog = await Blog.create({
    title,
    body,
    createdby: req.user._id,
    coverImg: `uploads/${req.file.filename}`,
  });

  return res.redirect(`/blog/${blog._id}`);
});

router.get("/:id", async (req, res) => {
  const id = req.params.id;
  const blog = await Blog.findById(id).populate("createdby");
  const comment = await Comment.find({ blogId: id }).populate("createdBy");
  res.render("showBlog", {
    blog: blog,
    user: req.user,
    comment: comment,
  });
});

router.post("/comment/:blogid", async (req, res) => {
  if (req.user) {
    await Comment.create({
      content: req.body.content,
      blogId: req.params.blogid,
      createdBy: req.user._id,
    });
    return res.redirect(`/blog/${req.params.blogid}`);
  }
  return res.render("signin");
});

module.exports = router;
