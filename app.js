// app.js
const express = require("express");
const path = require("path");
const postRoutes = require("./routes/postRoutes");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Connect database
connectDB();

// Routes
app.use("/blogposts", postRoutes);
app.get("/", (req, res) => res.redirect("/blogposts"));

// 404 Page
app.use((req, res) => {
  res.status(404).send("Trang không tồn tại");
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server chạy tại http://localhost:${PORT}`);
});