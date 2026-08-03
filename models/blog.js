const { Schema, model, default: mongoose } = require("mongoose");

const blogSchema = Schema(
  {
    title: {
      type: String,
      require: true,
    },
    body: {
      type: String,
      require: true,
    },
    coverImg: {
      type: String,
      require: false,
    },
    createdby: {
      type: mongoose.Schema.ObjectId,
      ref: "user",
    },
  },
  { timestamps: true },
);

const Blog = model("blog", blogSchema);

module.exports = Blog;
