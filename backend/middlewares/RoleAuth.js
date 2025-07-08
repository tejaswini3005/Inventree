import StoreManagerModel from "../models/StoreManagerModel.js";
import AdminModel from "../models/AdminModel.js";
import jwt from "jsonwebtoken";
import StaffModel from "../models/StaffModel.js";

export const RoleAuth = async (req, res, next) => {
    let token = req.cookies.managertoken;

    if(token == null) {
        token = req.cookies.admintoken;
    }

    if(token == null) {
        token = req.cookies.stafftoken;
    }

    if (!token) {
        return res.status(401).json({ error: "Please login first" });
    }

    try {
        let data = jwt.verify(token, process.env.JWT_SECRET);

        if (data.role === "admin") {
            const admin = await AdminModel.findOne({ _id: data.id});
            if (!admin) return res.status(401).json({ error: "Admin not found" });
            req.admin = admin;

        } else if (data.role === "manager") {

            const manager = await StoreManagerModel.findById(data.id);
            if (!manager) return res.status(401).json({ error: "Manager not found" });
            req.manager = manager;
        }

        else if(data.role === "staff") {
            const staff = await StaffModel.findOne({username : data.user});
            if (!staff) return res.status(401).json({ error: "Staff not found" });

            req.staff = staff;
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