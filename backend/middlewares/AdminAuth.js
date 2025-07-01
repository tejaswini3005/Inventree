import e from "express";
import AdminModel from "../models/AdminModel.js";
import jwt from 'jsonwebtoken';

export const AdminAuth = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ error: "Please login first" });
    }

    try {
        let data = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
        const admin = await AdminModel.findOne({ username : data.user});
        
        console.log(data.user);

        if (!admin) {
            return res.status(401).json({ error: "Please login first" });
        }

        req.admin = data;
        next();

    } catch (err) {
        console.log(err);
        return res.status(401).json({ error: "Invalid token" });
    }
}