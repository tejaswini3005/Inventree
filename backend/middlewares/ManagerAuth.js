import StoreManagerModel from "../models/StoreManagerModel.js";
import jwt from 'jsonwebtoken';

export const ManagerAuth = (req, res, next) => {
    const token = req.cookies.token;
    try {
        let data = jwt.verify(req.cookies.token, process.env.JWT_SECRET);
        const manager = StoreManagerModel.findOne({_id : data.id });

        if(!manager) {
            return res.status(401).json({ error: "Please login first" });
        }

        next();
    }

    catch (e) {
        console.log(err);
        return res.status(401).json({ error: "Invalid token" });
    }
}