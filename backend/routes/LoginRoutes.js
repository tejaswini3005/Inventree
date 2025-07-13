import express from 'express';
import AdminModel from '../models/AdminModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { AdminAuth } from '../middlewares/AdminAuth.js';
import ProductModel from '../models/ProductModel.js';
import InventoryModel from '../models/InventoryModel.js';
import StoreModel from '../models/StoreModel.js';
import PendingStoreRequest from '../models/PendingStoreRequest.js';
import StoreManagerModel from '../models/StoreManagerModel.js';
import StaffModel from '../models/StaffModel.js';

const router = express.Router();
/**
 * The route for basic login for admin.
 */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await AdminModel.findOne({ username });

    if (!admin) {
      return res.status(401).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: '20h' }
    );

    res.cookie("admintoken", token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    return res.status(200).json({ message: "Login Successful" });
  } catch (e) {
    console.error("Login error:", e);
    return res.status(500).json({ message: "Internal server error" });
  }
});

/**
 * The route for change password for admin.
 */
router.post("/changepassword", AdminAuth, async (req, res) => {
  try {
    const { oldpassword, newpassword } = req.body;

    const admin = await AdminModel.findOne({ username: req.admin.user });
    console.log(admin);

    const isPasswordValid = await bcrypt.compare(oldpassword, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Please make sure your old password matches" });
    }

    const hashedPassword = await bcrypt.hash(newpassword, 10);
    admin.password = hashedPassword;
    await admin.save();

    res.status(201).json({ message: "Password changed successfully" });
  }

  catch (e) {
    res.status(404).json({ message: "Internal server error " });
  }
});

/**
 * Get all the distinct categories for the inventory products 
*/
router.get("/categories", AdminAuth, async (req, res) => {
  try {
    const categories = await ProductModel.distinct("category");

    const inventory = await InventoryModel.findOne();

    const products = await Promise.all(
      categories.map(async (cat) => {
        const prodDocs = await ProductModel.find({ category: cat });

        const productsWithQuantity = prodDocs.map(prod => {
          const invEntry = inventory.products.find(item =>
            item.modelName.toString() === prod._id.toString()
          );

          return {
            ...prod.toObject(),
            quantity: invEntry ? invEntry.quantity : 0,
            stockStatus: invEntry ? invEntry.status : "UNKNOWN"
          };
        });

        return {
          category: cat,
          products: productsWithQuantity
        };
      })
    );

    res.status(201).json({ products });

  } catch (e) {
    console.error(e);
    res.status(404).json({ message: "Internal server error" });
  }
});

/**
 * Get all the store info 
 */
router.get('/stores', AdminAuth, async (req, res) => {
  try {
    const stores = await StoreModel.find().populate('manager', 'name email username PhoneNo');
    res.status(200).json(stores);
  } catch (err) {
    console.error(' Error fetching stores:', err);
    res.status(500).json({ message: 'Server error fetching stores.' });
  }
});

/**
 * Get all the pending store requests - from the pending store model. 
 */
router.get('/pending-store-requests', AdminAuth, async (req, res) => {
  try {
    const pending = await PendingStoreRequest.find();
    res.status(200).json(pending);
  } catch (err) {
    console.error(' Error fetching pending requests:', err);
    res.status(500).json({ message: 'Server error fetching pending requests' });
  }
});

/**
 * Route to edit the store data from the admin end 
 */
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

    res.status(200).json({ message: 'Store updated successfully' });
  } catch (error) {
    console.error('Edit store error:', error);
    res.status(500).json({ message: 'Server error while editing store' });
  }
});

router.get("/getcategories", AdminAuth, async (req, res) => {
  try {
    const categories = await ProductModel.distinct("category");

    res.status(201).json({ categories });
  }

  catch (e) {
    res.status(400).json({ message: "Internal server Error" });
  }
});

router.post("/products/add-or-update", AdminAuth, async (req, res) => {
  try {
    const {
      companyName,
      modelName,
      category,
      quantity,
      costPrice,
      manufacturingDate,
      dimensions
    } = req.body;

    console.log(req.body);

    const parsedQuantity = parseInt(quantity);
    const parsedCostPrice = parseFloat(costPrice);

    if (!companyName || !modelName || !category || isNaN(parsedQuantity) || isNaN(parsedCostPrice)) {
      return res.status(400).json({ message: "Invalid input data" });
    }

    const existingProduct = await ProductModel.findOne({
      companyName,
      modelName,
      category,
    });

    console.log(existingProduct);

    let inventory = await InventoryModel.findOne();
    if (!inventory) {
      inventory = await InventoryModel.create({ name: "Default Inventory", products: [] });
    }

    console.log(inventory);

    if (existingProduct) {
      if (existingProduct.costPrice != 0) { existingProduct.costPrice = parsedCostPrice; }
      if (manufacturingDate) existingProduct.manufacturingDate = new Date(manufacturingDate);
      if (dimensions) existingProduct.dimensions = dimensions;
      await existingProduct.save();

      const invProd = inventory.products.find(
        (p) => p.modelName && p.modelName.equals(existingProduct._id)
      );

      if (invProd) {
        invProd.quantity += parsedQuantity;
      }
      await inventory.save();

      return res.status(200).json({ message: "Product updated successfully" });

    } else {
      const newProduct = await ProductModel.create({
        companyName,
        modelName,
        category,
        costPrice: parsedCostPrice,
        manufacturingDate: manufacturingDate ? new Date(manufacturingDate) : null,
        dimensions: dimensions || '',
      });

      inventory.products.push({
        modelName: newProduct._id,
        quantity: parsedQuantity,
        category,
      });

      await inventory.save();

      return res.status(201).json({ message: "New product added successfully" });
    }

  } catch (err) {
    console.error("Error adding/updating product:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.delete('/delete-store/:id', async (req, res) => {
  try {
    const storeId = req.params.id;

    const store = await StoreModel.findById(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    if (store.manager) {
      await StaffModel.deleteMany({ storeid: store._id });
      await StoreManagerModel.findByIdAndDelete(store.manager);
    }
    await StoreModel.findByIdAndDelete(storeId);

    res.status(200).json({ message: '✅ Store and manager deleted successfully' });
  } catch (error) {
    console.error('❌ Delete store error:', error);
    res.status(500).json({ message: '❌ Server error while deleting store' });
  }
});

/**
 * Routes for store request actions 
 */
router.post('/approve-store-request/:id', async (req, res) => {
  try {
    const request = await PendingStoreRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });

    // Check if username already exists
    const existingManager = await StoreManagerModel.findOne({ username: request.username });
    if (existingManager) {
      return res.status(409).json({ message: ' Username already exists. Please resolve conflict before approving.' });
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

    newManager.storeid = newStore._id;
    await newManager.save();

    await PendingStoreRequest.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Store request approved and store created successfully.' });
  } catch (err) {
    console.error(' Approve request error:', err);
    res.status(500).json({ message: ' Server error approving request' });
  }
});

router.delete('/delete-store-request/:id', async (req, res) => {
  try {
    await PendingStoreRequest.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: ' Request deleted successfully' });
  } catch (err) {
    console.error(' Delete request error:', err);
    res.status(500).json({ message: 'Server error deleting request' });
  }
});

router.get("/logout", (req, res) => {
  res.clearCookie("admintoken", {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  });

  res.status(200).json({ message: "Logged out successfully." });
});

export default router;
