import StaffModel from "../models/StaffModel.js";
import jwt from 'jsonwebtoken';

export const StaffAuth = async (req, res, next) => {
    const token = req.cookies?.stafftoken;
    try {
        if (!token) {
            return res.status(401).json({ error: "Please login first" });
        }

        const data = jwt.verify(token, process.env.JWT_SECRET);
        const staff = await StaffModel.findOne({username : data.user});

        if(!staff) {
            return res.status(401).json({ error: "Staff not found. Please login again." });
        }

        req.staff = staff;
        next();
    }

    catch (e) {
        console.error("JWT error:", err);
        return res.status(401).json({ error: "Invalid token" });
    }
}