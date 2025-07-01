  import express from 'express';
  import AdminModel from '../models/AdminModel.js';
  import jwt from 'jsonwebtoken';
  import bcrypt from 'bcryptjs'; 
  import { AdminAuth } from '../middlewares/AdminAuth.js';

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
        secure: false, // set true if HTTPS in production
        sameSite: 'lax',
      });

      return res.status(200).json({ message: "Login Successful" });
    } catch (e) {
      console.error("Login error:", e); 
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  router.post("/changepassword", AdminAuth, async(req, res) => {
    try {
      const {oldpassword, newpassword} = req.body;

      const admin = await AdminModel.findOne({username : req.admin.user});
      console.log(admin);

      const isPasswordValid = await bcrypt.compare(oldpassword, admin.password);
      
      if(!isPasswordValid) {
        return res.status(401).json({message : "Please make sure your old password matches"});
      }

      const hashedPassword = await bcrypt.hash(newpassword, 10);
      admin.password = hashedPassword;
      await admin.save();

      res.status(201).json({message : "Password changed successfully"});
    }

    catch (e) {
      res.status(404).json({message : "Internal server error "});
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
