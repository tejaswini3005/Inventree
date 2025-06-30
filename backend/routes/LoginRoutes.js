import express from 'express';
import AdminModel from '../models/AdminModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs'; // ✅ ADD THIS

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await AdminModel.findOne({ username });

    if (!admin) {
      return res.status(401).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { user: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: '20h' }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // ✅ Use true if HTTPS in production
      sameSite: 'lax',
    });

    return res.status(200).json({ message: "Login Successful" });
  } catch (e) {
    console.error("Login error:", e); // ✅ Better logging
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  });

  res.status(200).json({ message: "Logged out successfully." });
});

export default router;
