import express from 'express';
import { StaffAuth } from '../middlewares/StaffAuth.js';
import ReturnModel from '../models/ReturnModel.js';
import StaffModel from '../models/StaffModel.js';
import StoreModel from '../models/StoreModel.js';

const router = express.Router();

router.get('/summary', StaffAuth, async (req, res) => {
    try {
        const staff = await StaffModel.findById(req.staff._id);
        if (!staff || !staff.storeid) {
            return res.status(404).json({ error: "Staff or store not found" });
        }

        const store = await StoreModel.findById(staff.storeid).lean();
        if (!store) {
            return res.status(404).json({ error: "Store not found" });
        }

        const products = store.products || [];

        let totalItems = products.length;
        let lowStock = 0;
        let outOfStock = 0;

        products.forEach(p => {
            if (p.quantity === 0) outOfStock++;
            else if (p.quantity <= p.lowerLimit) lowStock++;
        });

        res.json({
            totalItems,
            lowStock,
            outOfStock,
            alerts: [
                'Inventory update due today.',
                'Submit weekly report before Friday.',
            ]
        });
    } catch (err) {
        console.error("❌ Dashboard summary error:", err);
        res.status(500).json({ error: 'Dashboard summary failed' });
    }
});

router.get('/tasks', StaffAuth, async (req, res) => {
    try {
        const staff = await StaffModel.findById(req.staff._id).lean();
        if (!staff) return res.status(404).json({ error: "Staff not found" });

        const today = new Date();

        const formatted = (staff.tasks || []).map(task => ({
            id: task._id || task.description + task.dueDate,
            task: task.description,
            due: task.dueDate,
            priority: task.priority || 'Medium',
            overdue: new Date(task.dueDate) < today,
            status: task.status || 'Pending'
        }));

        res.json(formatted);
    } catch (err) {
        console.error("❌ Task fetch error:", err);
        res.status(500).json({ error: 'Task fetch failed' });
    }
});

router.get('/approved-requests', StaffAuth, async (req, res) => {
    try {
        const approved = await ReturnModel.find({
            staffId: req.staff._id,
            status: 'Approved',
        }).select('item status');

        res.json(approved);
    } catch (err) {
        console.error("❌ Approved request fetch error:", err);
        res.status(500).json({ error: 'Approved request fetch failed' });
    }
});

router.get('/rejected-requests', StaffAuth, async (req, res) => {
    try {
        const rejected = await ReturnModel.find({
            staffId: req.staff._id,
            status: 'Rejected',
        }).select('item status');

        res.json(rejected);
    } catch (err) {
        console.error("❌ Rejected request fetch error:", err);
        res.status(500).json({ error: 'Rejected request fetch failed' });
    }
});

export default router;
