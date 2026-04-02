// models/BlogPost.js
const mongoose = require("mongoose");

const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Tiêu đề không được để trống"],
      trim: true,
      maxlength: [200, "Tiêu đề tối đa 200 ký tự"],
    },
    body: {
      type: String,
      required: [true, "Nội dung không được để trống"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("BlogPost", blogPostSchema);