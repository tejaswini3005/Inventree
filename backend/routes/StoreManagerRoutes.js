import express from 'express';
import bcrypt from 'bcryptjs';
import StoreManagerModel from '../models/StoreManagerModel.js';
import PendingStoreRequest from '../models/PendingStoreRequest.js';
import StoreModel from '../models/StoreModel.js';
import ProductModel from '../models/ProductModel.js';
import jwt from 'jsonwebtoken';
import { ManagerAuth } from '../middlewares/ManagerAuth.js';
import NotificationModel from "../models/NotificationModel.js";
import InventoryModel from '../models/InventoryModel.js';
import LogsModel from "../models/LogsModel.js";
const router = express.Router();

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

    const notification = await NotificationModel.create({
      message: `New request for approval by ${username} for Storename : ${storeName}`,
      type: "New Request",
      createdAt: Date.now(),
      expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
    })

    const Inventory = await InventoryModel.findOne();
    Inventory.notifications.push({ notification_id: notification._id });

    await Inventory.save();

    res.status(201).json({
      message: 'Registration request submitted. Await admin approval.',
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
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase();
    const manager = await StoreManagerModel.findOne({ email: normalizedEmail });

    if (!manager) {
      return res.status(404).json({ message: ' Manager not found' });
    }

    if (manager.status !== 'approved') {
      return res.status(403).json({ message: 'Your account is pending admin approval.' });
    }

    const isMatch = await bcrypt.compare(password, manager.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const store = await StoreModel.findOne({ _id: manager.storeid });

    if (!store) {
      return res.status(404).json({ message: 'Store not found for this manager.' });
    }

    if (!store.products || store.products.length === 0) {
      return res.status(200).json({ redirect: true, id: store._id });
    }

    const token = jwt.sign(
      { id: manager._id, role: "manager" },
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
    console.error('Login error:', err);
    res.status(500).json({ message: ' Server error during login' });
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
  const manager = await StoreManagerModel.findOne({ _id: store.manager });

  if (!store) return res.status(404).send("Store not found");

  products.forEach(product => {
    store.products.push({
      modelName: product.modelId,
      quantity: product.quantity,
      threshold: product.threshold,
      category: product.category,
      lowerLimit: product.threshold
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

  // const notification = await NotificationModel.create({
  //   message: `New Store added ${store.storeName}`,
  //   type: "New Store",
  //   createdAt: Date.now(),
  //   expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
  // })

  // const logs = await LogsModel.create({
  //   description: 'Store Products updated successfully',
  //   action: 'UPDATE_PRODUCT',
  //   performedBy: manager._id,
  //   affectedResource: 'Products',
  //   timeStamp: new Date()
  // })

  // const Inventory = await InventoryModel.findOne();
  // Inventory.notifications.push({ notification_id: notification._id });

  // store.logs.push({ logs_id: logs._id });
  // Inventory.logs.push({ logs_id: logs._id });

  // await Inventory.save();
  // await store.save();

  const notification = await NotificationModel.create({
    message: `New products added to ${store.name}`,
    type: "Inventory Update",
    createdAt: Date.now(),
    expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  });

  const log = await LogsModel.create({
    description: 'Store products updated successfully',
    action: 'UPDATE_PRODUCT',
    performedBy: manager._id,
    affectedResource: 'Products',
    timeStamp: new Date()
  });

  const inventory = await InventoryModel.findOne();
  if (!inventory) return res.status(500).send("Inventory not found");

  inventory.notifications.push({ notification_id: notification._id });
  inventory.logs.push({ logs_id: log._id });

  store.logs.push({ logs_id: log._id });

  await inventory.save();
  await store.save();


  res.status(200).send("Products added successfully");
});

router.get('/products', ManagerAuth, async (req, res) => {
  try {
    const store = await StoreModel.findOne({ _id: req.manager.storeid })
      .populate({
        path: 'products.modelName',
        model: 'ProductModel'
      });

    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const enrichedProducts = store.products.map((storeProduct) => {
      const productDetails = storeProduct.modelName;

      return {
        _id: storeProduct._id,
        productId: productDetails?._id,
        modelName: productDetails?.modelName,
        companyName: productDetails?.companyName,
        category: storeProduct.category || productDetails?.category,
        costPrice: productDetails?.costPrice,
        manufacturingDate: productDetails?.manufacturingDate,
        dimensions: productDetails?.dimensions,
        quantity: storeProduct.quantity,
        quantitySold: storeProduct.quantitySold,
        status: storeProduct.status,
        color: storeProduct.color,
      };
    });

    res.json({ products: enrichedProducts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
});

router.post("/sold-products/:id", ManagerAuth, async (req, res) => {
  const productId = req.params.id;
  const { quantitySold } = req.body;

  if (!quantitySold || quantitySold <= 0) {
    return res.status(400).json({ message: "Invalid quantitySold value" });
  }

  try {
    const store = await StoreModel.findOne({ _id: req.manager.storeid });

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    // Find the product in the store
    const product = store.products.id(productId) || store.products.find(p => p._id.toString() === productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found in store" });
    }

    if (product.quantity < quantitySold) {
      return res.status(400).json({ message: "Not enough quantity in stock" });
    }

    const item = await ProductModel.findOne({ _id: productId });

    product.quantity -= quantitySold;
    product.quantitySold += quantitySold;

    if (product.quantity === 0) {
      product.status = "OUT_OF_STOCK";

      const notification = await NotificationModel.create({
        message: `Product out of stock! :  ${item.modelName}`,
        type: "Out of Stock",
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      });

      store.notifications.push({ notification_id: notification._id });

      await store.save();

    }

    else if (product.quantity <= product.lowerLimit) {

      product.status = "LOW_STOCK";

      const notification = await NotificationModel.create({
        message: `Low Stock Alert ! :  ${item.modelName}`,
        type: "Low Stock Alert",
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      });

      store.notifications.push({ notification_id: notification._id });

      await store.save();
    }

    else {
      product.status = "IN_STOCK";
    }

    await store.save();

    res.json({ message: "Product sold and stock updated successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal server error" });
  }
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
