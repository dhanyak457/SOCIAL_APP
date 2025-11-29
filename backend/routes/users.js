import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

const auth = (req, res, next) => {
  const token = req.headers.authorization;
  const decoded = jwt.verify(token, "SECRET");
  req.userId = decoded.id;
  next();
};

// Follow user
router.post("/:id/follow", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  const target = await User.findById(req.params.id);

  user.following.push(target._id);
  target.followers.push(user._id);

  await user.save();
  await target.save();
  res.json({ msg: "Followed!" });
});

// User profile
router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id).populate("followers").populate("following");
  res.json(user);
});

export default router;
