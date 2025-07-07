
import express from 'express';
import StoreModel from '../models/StoreModel.js';
import StoreManagerModel from '../models/StoreManagerModel.js';
import PendingStoreRequest from '../models/PendingStoreRequest.js';
const router = express.Router();

router.post('/add-store', async (req, res) => {
    try {
        const { managerId, storeName, address } = req.body;

        if (!managerId || !storeName || !address) {
            return res.status(400).json({ message: '❗ Required fields missing' });
        }

        // Find the pending manager
        const manager = await StoreManagerModel.findById(managerId);
        if (!manager || manager.status !== 'pending') {
            return res.status(404).json({ message: '❗ Manager not found or already approved' });
        }

        // Create store
        const newStore = new StoreModel({
            name: storeName.trim(),
            address: address.trim(),
            manager: manager._id,
        });
        await newStore.save();

        // Update manager
        manager.storeid = newStore._id;
        manager.status = 'approved'; // update status
        await manager.save();

        res.status(201).json({ message: '✅ Store created and manager approved successfully' });
    } catch (error) {
        console.error('❌ Add store error:', error);
        res.status(500).json({ message: '❌ Server error while adding store' });
    }
});



export default router;