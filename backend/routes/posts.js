import express from "express";
import Post from "../models/Post.js";
import Comment from "../models/Comment.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

const auth = (req, res, next) => {
  const token = req.headers.authorization;
  const decoded = jwt.verify(token, "SECRET");
  req.userId = decoded.id;
  next();
};

// Create a post
router.post("/", auth, async (req, res) => {
  const post = await Post.create({ user: req.userId, text: req.body.text });
  res.json(post);
});

// Like a post
router.post("/:id/like", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.likes.push(req.userId);
  await post.save();
  res.json(post);
});

// Comment on post
router.post("/:id/comment", auth, async (req, res) => {
  const comment = await Comment.create({
    post: req.params.id,
    user: req.userId,
    text: req.body.text
  });
  res.json(comment);
});

// Feed
router.get("/feed", async (req, res) => {
  const posts = await Post.find().populate("user").sort({ createdAt: -1 });
  res.json(posts);
});

export default router;
