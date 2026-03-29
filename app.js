const express = require('express');
const mongoose = require('mongoose');
const BlogPost = require('./models/BlogPost');

const app = express();

// Middleware (bắt buộc để đọc form)
app.use(express.urlencoded({ extended: true }));

// View engine
app.set('view engine', 'ejs');

// Kết nối MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/blogDB')
  .then(() => console.log('✅ Kết nối MongoDB thành công'))
  .catch(err => console.log('❌ Lỗi MongoDB:', err));


// ================= ROUTES =================

// Trang chủ
app.get('/', async (req, res) => {
  const posts = await BlogPost.find({});
  res.render('index', { posts });
});

// Form tạo bài viết
app.get('/blogposts/new', (req, res) => {
  res.render('create');
});

// Lưu bài viết
app.post('/blogposts/store', async (req, res) => {
  await BlogPost.create({
    title: req.body.title,
    body: req.body.body
  });

  res.redirect('/');
});

// Xem chi tiết
app.get('/blogposts/:id', async (req, res) => {
  const post = await BlogPost.findById(req.params.id);
  res.render('detail', { post });
});

// Server
app.listen(3000, () => {
  console.log('🚀 Server chạy tại http://localhost:3000');
});