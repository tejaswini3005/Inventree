import express from 'express';
import bcrypt from 'bcryptjs';
import StoreModel from '../models/StoreModel.js';
import StoreManagerModel from '../models/StoreManagerModel.js';

const router = express.Router();

router.post('/add-store', async (req, res) => {
  try {
    let { storeName, address, managerName, username, phone, email, password } = req.body;

    storeName = storeName?.trim();
    address = address?.trim();
    managerName = managerName?.trim();
    phone = phone?.trim();
    email = email?.trim();
    username = username?.trim();

    const uniqueUsername = `${username}_${Date.now()}`;
    const rawPassword = password || Math.random().toString(36).slice(-8);
    const hashedPassword = await bcrypt.hash(rawPassword, 10);

    const newManager = new StoreManagerModel({
      name: managerName,
      username: uniqueUsername,
      password: hashedPassword,
      PhoneNo: phone,
      email,
    });
    await newManager.save();

    const newStore = new StoreModel({
      name: storeName,
      address,
      manager: newManager._id,
    });
    await newStore.save();

    newManager.storeid = newStore._id;
    await newManager.save();

    res.status(201).json({
      message: '✅ Store and manager created successfully!',
      username: uniqueUsername,
    });
  } catch (error) {
    console.error('❌ Add store error:', error);
    res.status(500).json({ message: '❌ Server error while adding store.' });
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

export default router;
