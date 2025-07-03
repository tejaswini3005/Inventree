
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

router.get('/stores', async (req, res) => {
    try {
        const stores = await StoreModel.find().populate('manager', 'name email username PhoneNo');
        res.status(200).json(stores);
    } catch (err) {
        console.error('❌ Error fetching stores:', err);
        res.status(500).json({ message: 'Server error fetching stores.' });
    }
});

router.put('/edit-store/:id', async (req, res) => {
    try {
        const storeId = req.params.id;
        const { storeName, address, managerName, email, phone } = req.body;

        const store = await StoreModel.findById(storeId).populate('manager');
        if (!store) return res.status(404).json({ message: 'Store not found' });

        store.name = storeName || store.name;
        store.address = address || store.address;
        await store.save();

        const manager = store.manager;
        if (manager) {
            manager.name = managerName || manager.name;
            manager.email = email || manager.email;
            manager.PhoneNo = phone || manager.PhoneNo;
            await manager.save();
        }

        res.status(200).json({ message: '✅ Store updated successfully' });
    } catch (error) {
        console.error('❌ Edit store error:', error);
        res.status(500).json({ message: '❌ Server error while editing store' });
    }
});

router.delete('/delete-store/:id', async (req, res) => {
    try {
        const storeId = req.params.id;

        const store = await StoreModel.findById(storeId);
        if (!store) return res.status(404).json({ message: 'Store not found' });

        if (store.manager) {
            await StoreManagerModel.findByIdAndDelete(store.manager);
        }

        await StoreModel.findByIdAndDelete(storeId);

        res.status(200).json({ message: '✅ Store and manager deleted successfully' });
    } catch (error) {
        console.error('❌ Delete store error:', error);
        res.status(500).json({ message: '❌ Server error while deleting store' });
    }
});

router.get('/pending-store-requests', async (req, res) => {
    try {
        const pending = await PendingStoreRequest.find();
        res.status(200).json(pending);
    } catch (err) {
        console.error('❌ Error fetching pending requests:', err);
        res.status(500).json({ message: 'Server error fetching pending requests' });
    }
});

// APPROVE request
router.post('/approve-store-request/:id', async (req, res) => {
    try {
        const request = await PendingStoreRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        // Check if username already exists
        const existingManager = await StoreManagerModel.findOne({ username: request.username });
        if (existingManager) {
            return res.status(409).json({ message: '❌ Username already exists. Please resolve conflict before approving.' });
        }

        const newManager = new StoreManagerModel({
            name: request.managerName,
            email: request.email.toLowerCase(), // normalize
            PhoneNo: request.phone,
            username: request.username || request.email.toLowerCase(),
            password: request.password || 'defaultpassword',
            storeCode: request.storeCode || '',
            status: 'approved',
        });
        await newManager.save();

        const newStore = new StoreModel({
            name: request.storeName,
            address: request.storeAddress,
            manager: newManager._id,
        });
        await newStore.save();

        // Link store to manager
        newManager.storeid = newStore._id;
        await newManager.save();

        

        await PendingStoreRequest.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: '✅ Store request approved and store created successfully.' });
    } catch (err) {
        console.error('❌ Approve request error:', err);
        res.status(500).json({ message: '❌ Server error approving request' });
    }
});

// DELETE request
router.delete('/delete-store-request/:id', async (req, res) => {
    try {
        await PendingStoreRequest.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: '❌ Request deleted successfully' });
    } catch (err) {
        console.error('❌ Delete request error:', err);
        res.status(500).json({ message: '❌ Server error deleting request' });
    }
});

export default router;