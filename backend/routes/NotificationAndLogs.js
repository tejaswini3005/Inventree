import express from 'express';
import { RoleAuth } from '../middlewares/RoleAuth.js';
import InventoryModel from '../models/InventoryModel.js';
import StoreModel from '../models/StoreModel.js';
import NotificationModel from '../models/NotificationModel.js';
import LogsModel from '../models/LogsModel.js';
const router = express.Router();

router.get("/notification", RoleAuth, async (req, res) => {
    try {
        let notificationIds = [];

        if (req.admin) {
            const inventory = await InventoryModel.findOne();
            if (!inventory) return res.status(404).json({ message: "Inventory not found" });

            notificationIds = inventory.notifications.map(n => n.notification_id);
        } else {
            const store = await StoreModel.findById(req.manager.storeid);
            if (!store) return res.status(404).json({ message: "Store not found" });

            notificationIds = store.notifications.map(n => n.notification_id);
        }

        const notifications = await NotificationModel.find({
            _id: { $in: notificationIds },
        }).sort({ createdAt: -1 }); // Optional: sort newest first

        res.status(200).json({ notifications });
    } catch (e) {
        console.error("Notification fetch error:", e);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/logs", RoleAuth, async (req, res) => {
    try {
        let logIds = [];

        if (req.admin) {
            const inventory = await InventoryModel.findOne();
            if (!inventory) return res.status(404).json({ message: "Inventory not found" });

            logIds = inventory.logs.map(l => l.logs_id);
        } else {
            const store = await StoreModel.findById(req.manager.storeid);
            if (!store) return res.status(404).json({ message: "Store not found" });

            logIds = store.logs.map(l => l.logs_id); 
        }

        const logs = await LogsModel.find({
            _id: { $in: logIds },
        }).sort({ createdAt: -1 });

        res.status(200).json({ logs });

    } catch (e) {
        console.error("Logs fetch error:", e);
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;