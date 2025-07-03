import express from 'express';
import PendingStoreRequest from '../models/PendingStoreRequest.js';
import StoreModel from '../models/StoreModel.js';
import StoreManagerModel from '../models/StoreManagerModel.js';

const router = express.Router();

router.get('/pending-requests', async (req, res) => {
    try {
        const requests = await PendingStoreRequest.find().sort({ createdAt: -1 });
        res.status(200).json(requests);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching requests' });
    }
});

router.post('/approve-request/:id', async (req, res) => {
    try {
        const request = await PendingStoreRequest.findById(req.params.id);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        const newManager = new StoreManagerModel({
            name: request.managerName,
            username: request.username,
            password: request.password,
            PhoneNo: request.phone,
            email: request.email,
            status: 'approved',
            requestedStore: {
                name: request.storeName,
                address: request.storeAddress
            }
        });

        await newManager.save();

        const newStore = new StoreModel({
            name: request.storeName,
            address: request.storeAddress,
            manager: newManager._id
        });
        await newStore.save();

        newManager.storeid = newStore._id;
        await newManager.save();

        await PendingStoreRequest.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: '✅ Approved and store created' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Approval failed' });
    }
});

router.delete('/reject-request/:id', async (req, res) => {
    try {
        await PendingStoreRequest.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: '❌ Request rejected and removed' });
    } catch (err) {
        res.status(500).json({ message: 'Error rejecting request' });
    }
});

export default router;
