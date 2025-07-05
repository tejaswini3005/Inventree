import StoreManagerModel from "../models/StoreManagerModel.js";
import jwt from 'jsonwebtoken';

export const ManagerAuth = async (req, res, next) => {
    const token = req.cookies.token;
    try {
        let data = jwt.verify(token, process.env.JWT_SECRET);
        const manager = await StoreManagerModel.findOne({_id : data.id });

        if(!manager) {
            return res.status(401).json({ error: "Please login first" });
        }

        req.manager = manager;
        next();
    }

    catch (e) {
        console.log(err);
        return res.status(401).json({ error: "Invalid token" });
    }
}