// controllers/postController.js
const BlogPost = require("../models/BlogPost");

// Trang chủ - danh sách bài viết
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 });
    res.render("index", { posts });
  } catch (error) {
    console.error("GET ALL POSTS ERROR:", error);
    res.status(500).send("Lỗi server");
  }
};

// Xem chi tiết bài viết
exports.getPostDetail = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).send("Bài viết không tồn tại");
    res.render("detail", { post });
  } catch (error) {
    console.error("GET POST DETAIL ERROR:", error);
    res.status(500).send("Lỗi server");
  }
};

// Form tạo bài viết mới
exports.getCreatePost = (req, res) => {
  res.render("create", { error: null });
};

// Lưu bài viết mới
exports.createPost = async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) {
      return res.render("create", {
        error: "Vui lòng điền đầy đủ tiêu đề và nội dung",
      });
    }

    const newPost = new BlogPost({ title, body });
    await newPost.save();
    res.redirect("/blogposts");
  } catch (error) {
    console.error("CREATE POST ERROR:", error);
    res.status(500).send("Lỗi server");
  }
};

// Form sửa bài viết
exports.getEditPost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).send("Bài viết không tồn tại");
    res.render("edit", { post, error: null });
  } catch (error) {
    console.error("GET EDIT POST ERROR:", error);
    res.status(500).send("Lỗi server");
  }
};

// Cập nhật bài viết
exports.updatePost = async (req, res) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) {
      const post = await BlogPost.findById(req.params.id);
      return res.render("edit", {
        post,
        error: "Vui lòng điền đầy đủ tiêu đề và nội dung",
      });
    }

    await BlogPost.findByIdAndUpdate(req.params.id, { title, body });
    res.redirect("/blogposts");
  } catch (error) {
    console.error("UPDATE POST ERROR:", error);
    res.status(500).send("Lỗi server");
  }
};

// Xóa bài viết
exports.deletePost = async (req, res) => {
  try {
    await BlogPost.findByIdAndDelete(req.params.id);
    res.redirect("/blogposts");
  } catch (error) {
    console.error("DELETE POST ERROR:", error);
    res.status(500).send("Lỗi server");
  }
};