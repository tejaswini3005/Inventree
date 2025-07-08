import StoreManagerModel from "../models/StoreManagerModel.js";
import jwt from "jsonwebtoken";

export const ManagerAuth = async (req, res, next) => {
  const token = req.cookies?.managertoken;
  if (!token) {
    return res.status(401).json({ error: "Please login first" });
  }

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    const manager = await StoreManagerModel.findById(data.id); // ✅ use `id`, not `username`

    if (!manager) {
      return res.status(401).json({ error: "Manager not found. Please login again." });
    }

    req.manager = manager;
    next();
  } catch (err) {
    console.error("JWT error:", err);
    return res.status(401).json({ error: "Invalid token" });
  }
};
