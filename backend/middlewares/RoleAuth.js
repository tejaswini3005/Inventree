import StoreManagerModel from "../models/StoreManagerModel.js";
import AdminModel from "../models/AdminModel.js";
import jwt from "jsonwebtoken";

export const RoleAuth = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ error: "Please login first" });
    }

    try {
        let data = jwt.verify(token, process.env.JWT_SECRET);

        if (data.role === "admin") {
            const admin = await AdminModel.findOne({ username: data.user});
            if (!admin) return res.status(401).json({ error: "Admin not found" });
            req.admin = admin;

        } else if (data.role === "manager") {

            const manager = await StoreManagerModel.findById(data.id);
            if (!manager) return res.status(401).json({ error: "Manager not found" });
            req.manager = manager;
        }
        else {
            return res.status(401).json({ error: "Please login first" });
        }

        next();

    } catch (err) {
        console.log(err);
        return res.status(401).json({ error: "Invalid token" });
    }
}