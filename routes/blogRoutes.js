const express = require('express');
const router = express.Router();
const BlogPost = require('../models/BlogPost');

// Trang chủ
router.get('/', async (req, res) => {
  try {
    const posts = await BlogPost.find().sort({ createdAt: -1 });
    res.render('index', { posts });
  } catch (error) {
    res.status(500).send('Lỗi server');
  }
});

// Form tạo bài viết
router.get('/blogposts/new', (req, res) => {
  res.render('create');
});

// Lưu bài viết
router.post('/blogposts/store', async (req, res) => {
  try {
    const { title, body } = req.body;

    if (!title || !body) {
      return res.send('Thiếu dữ liệu');
    }

    await BlogPost.create({ title, body });

    res.redirect('/');
  } catch (error) {
    res.status(500).send('Lỗi khi lưu dữ liệu');
  }
});

// Chi tiết
router.get('/blogposts/:id', async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) return res.send('Không tìm thấy');

    res.render('detail', { post });
  } catch (error) {
    res.status(500).send('ID không hợp lệ');
  }
});

module.exports = router;