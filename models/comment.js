const { model, Schema } = require("mongoose");
const mongoose = require("mongoose");

const commentSchema = new Schema(
  {
    content: {
      type: String,
      required: true,
    },
    blogId: {
      type: mongoose.Schema.ObjectId,
      ref: "blog",
    },
    createdBy: {
      type: mongoose.Schema.ObjectId,
      ref: "user",
    },
  },
  { timestamps: true },
);

const Comment = model("comment", commentSchema);

module.exports = Comment;
