import express from 'express';
import AdminModel from '../models/AdminModel.js';
import jwt from 'jsonwebtoken';
const router = express.Router();

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const admin = await AdminModel.findOne({ username: username });

        if (!admin) {
            res.status(401).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, admin.password);

        if (!isPasswordValid) {
            res.status(401).json({ message: "User not found" });
        }

        const token = jwt.sign(
            { user: admin.username},
            process.env.JWT_SECRET,
            { expiresIn: '20h' }
        );

        console.log(token);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
        });

        res.status(201).json({ message: "Login Successful" });
    }
    catch (e) {
        res.status(404).json({ message: "Internal server error" });
    }
});

export default router;