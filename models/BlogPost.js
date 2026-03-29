const mongoose = require('mongoose');

// Tạo Schema (cấu trúc dữ liệu)
const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tiêu đề không được để trống'],
      trim: true,
      maxlength: [200, 'Tiêu đề tối đa 200 ký tự']
    },
    body: {
      type: String,
      required: [true, 'Nội dung không được để trống']
    }
  },
  {
    timestamps: true // tự động thêm createdAt, updatedAt
  }
);

// Tạo Model
const BlogPost = mongoose.model('BlogPost', blogPostSchema);

// Export để dùng ở app.js
module.exports = BlogPost;