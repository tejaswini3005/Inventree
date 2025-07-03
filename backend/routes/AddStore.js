
// import express from 'express';
// import StoreModel from '../models/StoreModel.js';
// import StoreManagerModel from '../models/StoreManagerModel.js';

// const router = express.Router();

// /**
//  * 🔹 Admin adds store for a pending manager
//  * Route: POST /admin/add-store
//  * Body: { managerId, storeName, address }
//  */
// router.post('/add-store', async (req, res) => {
//   try {
//     const { managerId, storeName, address } = req.body;

//     if (!managerId || !storeName || !address) {
//       return res.status(400).json({ message: '❗ Required fields missing' });
//     }

//     // Find the pending manager
//     const manager = await StoreManagerModel.findById(managerId);
//     if (!manager || manager.status !== 'pending') {
//       return res.status(404).json({ message: '❗ Manager not found or already approved' });
//     }

//     // Create store
//     const newStore = new StoreModel({
//       name: storeName.trim(),
//       address: address.trim(),
//       manager: manager._id,
//     });
//     await newStore.save();

//     // Update manager
//     manager.storeid = newStore._id;
//     manager.status = 'approved'; // update status
//     await manager.save();

//     res.status(201).json({ message: '✅ Store created and manager approved successfully' });
//   } catch (error) {
//     console.error('❌ Add store error:', error);
//     res.status(500).json({ message: '❌ Server error while adding store' });
//   }
// });

// /**
//  * 🔹 Get all stores (for admin dashboard)
//  */
// router.get('/stores', async (req, res) => {
//   try {
//     const stores = await StoreModel.find().populate('manager', 'name email username PhoneNo');
//     res.status(200).json(stores);
//   } catch (err) {
//     console.error('❌ Error fetching stores:', err);
//     res.status(500).json({ message: 'Server error fetching stores.' });
//   }
// });

// /**
//  * 🔹 Edit store + manager details
//  */
// router.put('/edit-store/:id', async (req, res) => {
//   try {
//     const storeId = req.params.id;
//     const { storeName, address, managerName, email, phone } = req.body;

//     const store = await StoreModel.findById(storeId).populate('manager');
//     if (!store) return res.status(404).json({ message: 'Store not found' });

//     store.name = storeName || store.name;
//     store.address = address || store.address;
//     await store.save();

//     const manager = store.manager;
//     if (manager) {
//       manager.name = managerName || manager.name;
//       manager.email = email || manager.email;
//       manager.PhoneNo = phone || manager.PhoneNo;
//       await manager.save();
//     }

//     res.status(200).json({ message: '✅ Store updated successfully' });
//   } catch (error) {
//     console.error('❌ Edit store error:', error);
//     res.status(500).json({ message: '❌ Server error while editing store' });
//   }
// });

// /**
//  * 🔹 Delete store and manager
//  */
// router.delete('/delete-store/:id', async (req, res) => {
//   try {
//     const storeId = req.params.id;

//     const store = await StoreModel.findById(storeId);
//     if (!store) return res.status(404).json({ message: 'Store not found' });

//     if (store.manager) {
//       await StoreManagerModel.findByIdAndDelete(store.manager);
//     }

//     await StoreModel.findByIdAndDelete(storeId);

//     res.status(200).json({ message: '✅ Store and manager deleted successfully' });
//   } catch (error) {
//     console.error('❌ Delete store error:', error);
//     res.status(500).json({ message: '❌ Server error while deleting store' });
//   }
// });

// export default router;
