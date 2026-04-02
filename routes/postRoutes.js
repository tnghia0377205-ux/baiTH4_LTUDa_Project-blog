// routes/postRoutes.js
const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

// Trang chủ - danh sách bài viết
router.get("/", postController.getAllPosts);

// Form tạo bài viết mới
router.get("/new", postController.getCreatePost);

// Lưu bài viết mới
router.post("/store", postController.createPost);

// Xem chi tiết bài viết
router.get("/:id", postController.getPostDetail);

// Form chỉnh sửa bài viết
router.get("/:id/edit", postController.getEditPost);

// Cập nhật bài viết
router.post("/:id/update", postController.updatePost);

// Xóa bài viết
router.post("/:id/delete", postController.deletePost);

module.exports = router;