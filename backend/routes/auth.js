import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ msg: "Username and password required" });
    }
    const hash = bcrypt.hashSync(password, 10);
    const user = await User.create({ username, password: hash });
    res.json({ msg: "User registered", user: { username: user.username, _id: user._id } });
  } catch (err) {
    console.error("Register error:", err.message);
    res.status(500).json({ msg: "Registration failed: " + err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ msg: "Username and password required" });
    }
    const user = await User.findOne({ username });

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(400).json({ msg: "Invalid login" });
    }

    const token = jwt.sign({ id: user._id }, "SECRET");
    res.json({ token });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ msg: "Login failed: " + err.message });
  }
});

export default router;
