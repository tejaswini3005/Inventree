import express from 'express';
import bcrypt from 'bcryptjs';
import StoreManagerModel from '../models/StoreManagerModel.js';
import PendingStoreRequest from '../models/PendingStoreRequest.js';
import StoreModel from '../models/StoreModel.js';
import ProductModel from '../models/ProductModel.js';
import jwt from 'jsonwebtoken';
import { ManagerAuth } from '../middlewares/ManagerAuth.js';
const router = express.Router();

// router.post('/register', async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       phone,
//       password,
//       storeName,
//       storeAddress,
//       storeCode
//     } = req.body;

//     if (!name || !email || !phone || !password || !storeName || !storeAddress) {
//       return res.status(400).json({ message: '❌ All fields are required.' });
//     }

//     const normalizedEmail = email.toLowerCase();

//     const existingApproved = await StoreManagerModel.findOne({ email: normalizedEmail });
//     const existingPending = await PendingStoreRequest.findOne({ email: normalizedEmail });

//     if (existingApproved || existingPending) {
//       return res.status(409).json({ message: '❌ Email already exists or pending approval.' });
//     }

//     const username = normalizedEmail.split('@')[0] + '_' + Date.now();
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newRequest = new PendingStoreRequest({
//       managerName: name,
//       username,
//       password: hashedPassword,
//       phone,
//       email: normalizedEmail,
//       storeName,
//       storeAddress
//     });

//     await newRequest.save();

//     res.status(201).json({
//       message: '✅ Registration request submitted. Await admin approval.',
//       username
//     });
//   } catch (err) {
//     console.error('❌ Register error:', err);
//     res.status(500).json({ message: '❌ Failed to register store manager' });
//   }
// });

router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, storeName, storeAddress, storeCode } = req.body;

    if (!name || !email || !phone || !password || !storeName || !storeAddress) {
      return res.status(400).json({ message: '❌ All fields are required.' });
    }

    const normalizedEmail = email.toLowerCase();

    const existingApproved = await StoreManagerModel.findOne({ email: normalizedEmail });
    const existingPending = await PendingStoreRequest.findOne({ email: normalizedEmail });

    if (existingApproved || existingPending) {
      return res.status(409).json({ message: '❌ Email already exists or pending approval.' });
    }

    const username = `${normalizedEmail.split('@')[0]}_${Date.now()}`;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newRequest = new PendingStoreRequest({
      managerName: name,
      username,
      password: hashedPassword,
      phone,
      email: normalizedEmail,
      storeName,
      storeAddress,
    });

    await newRequest.save();

    res.status(201).json({
      message: '✅ Registration request submitted. Await admin approval.',
      username
    });
  } catch (err) {
    console.error('❌ Register error:', err);
    res.status(500).json({ message: '❌ Failed to register store manager' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: '❗ Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase();
    const manager = await StoreManagerModel.findOne({ email: normalizedEmail });

    if (!manager) {
      return res.status(404).json({ message: '❌ Manager not found' });
    }

    if (manager.status !== 'approved') {
      return res.status(403).json({ message: '❌ Your account is pending admin approval.' });
    }

    const isMatch = await bcrypt.compare(password, manager.password);
    if (!isMatch) {
      return res.status(401).json({ message: '❌ Invalid email or password' });
    }

    const store = await StoreModel.findOne({ _id: manager.storeid });

    if (store.products.length === 0) {
      return res.status(200).json({ redirect: true, id: store._id });
    }

    const token = jwt.sign(
      { id: manager._id },
      process.env.JWT_SECRET,
      { expiresIn: '20h' }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // set true if HTTPS in production
      sameSite: 'lax',
    });

    res.status(200).json({
      message: '✅ Login successful',
      manager: {
        id: manager._id,
        name: manager.name,
        username: manager.username,
        email: manager.email,
        storeid: manager.storeid,
        storeCode: manager.storeCode,
      }
    });
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ message: '❌ Server error during login' });
  }
});

router.get('/categories', async (req, res) => {
  try {
    const products = await ProductModel.find();
    res.status(200).json({ products });
  }

  catch (e) {
    console.log(e);
    res.status(404).json({ message: "Internal server error" });
  }
});

router.post('/:storeId/add-products', async (req, res) => {
  const { products } = req.body;
  const store = await StoreModel.findById(req.params.storeId);

  if (!store) return res.status(404).send("Store not found");

  products.forEach(product => {
    store.products.push({
      modelName: product.modelId,
      quantity: product.quantity,
      threshold: product.threshold,
      category: product.category,
    });
  });

  await store.save();

  const token = jwt.sign(
    { id: store.manager },
    process.env.JWT_SECRET,
    { expiresIn: '20h' }
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // set true if HTTPS in production
    sameSite: 'lax',
  });

  res.status(200).send("Products added successfully");
});

router.get("/logout", ManagerAuth, (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  });

  res.status(200).json({ message: "Logged out successfully." });
});

export default router;
