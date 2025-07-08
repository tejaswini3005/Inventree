// routes/auth.js
import AdminModel from '../models/AdminModel.js';
import StaffModel from '../models/StaffModel.js';
import StoreManagerModel from '../models/StoreManagerModel.js';
import nodemailer from 'nodemailer';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import router from './LoginRoutes.js';

router.post('/forgot-password', async (req, res) => {
    const { role, identifier } = req.body;

    let user = null;
    let email = '';

    try {
        if (role === 'admin') {
            user = await AdminModel.findOne({ username: identifier });
            email = user?.email;
        } else if (role === 'staff') {
            user = await StaffModel.findOne({ username: identifier });
            email = user?.email;
        } else if (role === 'storemanager') {
            user = await StoreManagerModel.findOne({ email: identifier });
            email = identifier;
        }

        if (!user || !email) {
            return res.status(404).json({ message: 'User not found' });
        }

        const token = jwt.sign(
            { id: user._id, role },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );

        const resetLink = `http://localhost:3000/reset-password/${token}`;

        // Configure nodemailer
        const transporter = nodemailer.createTransport({
            service: 'Gmail',
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_PASS
            }
        });

        await transporter.sendMail({
            from: '"Your App" <no-reply@yourapp.com>',
            to: email,
            subject: 'Reset Your Password',
            html: `<p>Click the link to reset your password:</p><a href="${resetLink}">${resetLink}</a>`
        });

        return res.json({ message: 'Verification email sent' });
    } catch (err) {
        console.error('Forgot Password Error:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.post('/reset-password/:token', async (req, res) => {
    const { token } = req.params;
    const { password } = req.body;

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const { id, role } = decoded;

        const hashedPassword = await bcrypt.hash(password, 12);

        let Model;
        if (role === 'admin') Model = AdminModel;
        else if (role === 'staff') Model = StaffModel;
        else if (role === 'storemanager') Model = StoreManagerModel;
        else return res.status(400).json({ message: 'Invalid role' });

        await Model.findByIdAndUpdate(id, { password: hashedPassword });

        res.json({ message: 'Password updated successfully' });
    } catch (err) {
        console.error('Reset Password Error:', err);
        res.status(400).json({ message: 'Invalid or expired token' });
    }
});

export default router