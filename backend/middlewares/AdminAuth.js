// backend/middlewares/AdminAuth.js
import AdminModel from "../models/AdminModel.js";
import jwt from "jsonwebtoken";

export const AdminAuth = async (req, res, next) => {
  const token = req.cookies?.admintoken;
  if (!token) {
    return res.status(401).json({ error: "Please login first" });
  }

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
     const admin = await AdminModel.findById(data.id); 

    if (!admin) {
      return res.status(401).json({ error: "Admin not found. Please log in again." });
    }

    req.admin = data;
    next();
  } catch (err) {
    console.log(err);
    return res.status(401).json({ error: "Invalid token" });
  }
};
