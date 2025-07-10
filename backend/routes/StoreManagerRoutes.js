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
import StaffModel from '../models/StaffModel.js';
import OrderModel from '../models/OrderModel.js';
import ReturnModel from "../models/ReturnModel.js";
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, storeName, storeAddress } = req.body;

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
    });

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

    res.cookie("managertoken", token, {
      httpOnly: true,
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

router.post('/:storeId/add-products', async (req, res) => {
  try {
    const { products } = req.body;
    const store = await StoreModel.findById(req.params.storeId);
    const manager = await StoreManagerModel.findById(store.manager);

    if (!store) return res.status(404).json({ message: "Store not found" });

    for (const product of products) {
      const masterProduct = await ProductModel.findById(product.modelId);
      if (!masterProduct) continue;

      store.products.push({
        modelName: masterProduct._id,
        quantity: product.quantity,
        lowerLimit: product.threshold,
        category: masterProduct.category,
        color: masterProduct.color,
      });
    }

    await store.save();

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
    if (!inventory) return res.status(500).json({ message: "Inventory not found" });

    inventory.notifications.push({ notification_id: notification._id });
    inventory.logs.push({ logs_id: log._id });
    store.logs.push({ logs_id: log._id });

    await inventory.save();
    await store.save();

    res.status(200).json({ message: "Products added successfully" });

  } catch (error) {
    console.error("❌ Error adding products:", error);
    res.status(500).json({ message: "Failed to add products" });
  }
});

router.get('/categories', async (req, res) => {
  try {
    const products = await ProductModel.find();
    res.status(200).json({ products });
  } catch (e) {
    console.log(e);
    res.status(404).json({ message: "Internal server error" });
  }
});

router.get('/products', ManagerAuth, async (req, res) => {
  try {
    const store = await StoreModel.findOne({ _id: req.manager.storeid }).populate('products.modelName');
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const enrichedProducts = store.products.map((storeProduct) => {
      const master = storeProduct.modelName;
      return {
        _id: storeProduct._id,
        productId: master?._id,
        modelName: master?.modelName,
        companyName: master?.companyName,
        category: storeProduct.category || master?.category,
        costPrice: master?.costPrice,
        manufacturingDate: master?.manufacturingDate,
        dimensions: master?.dimensions,
        quantity: storeProduct.quantity,
        quantitySold: storeProduct.quantitySold,
        status: storeProduct.status,
        color: storeProduct.color || master?.color,
      };
    });

    res.status(200).json({ products: enrichedProducts });
  } catch (err) {
    console.error("Error fetching store products:", err);
    res.status(500).json({ message: 'Server Error' });
  }
});

router.post('/mark-order-delivered/:orderId', ManagerAuth, async (req, res) => {
  try {
    const order = await OrderModel.findById(req.params.orderId).populate('products.modelName');
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.status === 'Delivered') {
      return res.status(400).json({ message: "Order is already marked as delivered." });
    }

    const store = await StoreModel.findById(order.storeId);
    if (!store) return res.status(404).json({ message: "Store not found" });

    for (const item of order.products) {
      const existingProduct = store.products.find(p =>
        String(p.modelName) === String(item.modelName._id)
      );

      if (existingProduct) {
        existingProduct.quantity += item.quantity;
      } else {
        store.products.push({
          modelName: item.modelName._id,
          quantity: item.quantity,
          lowerLimit: 5,
          category: item.modelName.category,
          color: item.modelName.color,
        });
      }
    }

    order.status = 'Delivered';
    order.deliveredAt = new Date();

    await order.save();
    await store.save();

    res.status(200).json({ message: "✅ Order marked as delivered and products added to store" });
  } catch (err) {
    console.error("❌ Delivery error:", err);
    res.status(500).json({ message: "Failed to mark order as delivered" });
  }
});

router.post("/sold-products/:id", ManagerAuth, async (req, res) => {
  try {
    const { quantitySold } = req.body;
    const store = await StoreModel.findById(req.manager.storeid).populate('products.modelName');
    if (!store) return res.status(404).json({ message: "Store not found" });

    const product = store.products.id(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.quantity < quantitySold) {
      return res.status(400).json({ message: "Not enough quantity in stock" });
    }

    product.quantity -= quantitySold;
    product.quantitySold += quantitySold;

    const masterProduct = product.modelName;

    if (product.quantity === 0) {
      product.status = "OUT_OF_STOCK";
      const notification = await NotificationModel.create({
        message: `Product out of stock: ${masterProduct.modelName}`,
        type: "Out of Stock",
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      });
      store.notifications.push({ notification_id: notification._id });
    } else if (product.quantity <= product.lowerLimit) {
      product.status = "LOW_STOCK";
      const notification = await NotificationModel.create({
        message: `Low stock alert: ${masterProduct.modelName}`,
        type: "Low Stock Alert",
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      });
      store.notifications.push({ notification_id: notification._id });
    } else {
      product.status = "IN_STOCK";
    }

    await store.save();
    res.status(200).json({ message: "Product sold and updated successfully" });
  } catch (e) {
    console.error("❌ Error during sale update:", e);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/getstaffdetails", ManagerAuth, async (req, res) => {
  try {
    const manager = req.manager;
    const store = await StoreModel.findOne({ _id: manager.storeid });

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    const staff = await Promise.all(
      store.staffs.map(async (id) => {
        const prod = await StaffModel.findById(id);
        return prod;
      })
    );

    res.status(200).json({ staff });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/approvestaff", ManagerAuth, async (req, res) => {
  try {
    const { staffId } = req.body;
    await StaffModel.findByIdAndUpdate(staffId, { verified: true });
    res.status(200).json({ message: "Staff approved" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error approving staff" });
  }
});

router.delete("/deletestaff/:id", ManagerAuth, async (req, res) => {
  try {
    const staffId = req.params.id;

    const deletedStaff = await StaffModel.findByIdAndDelete(staffId);
    if (!deletedStaff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    await StoreModel.updateOne(
      { _id: deletedStaff.storeid },
      { $pull: { staffs: staffId } }
    );

    res.status(200).json({ message: "Staff deleted successfully" });
  } catch (err) {
    console.error("Error deleting staff:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/orders", ManagerAuth, async (req, res) => {
  try {
    const storeId = req.manager.storeid;

    const orders = await OrderModel.find({ storeId })
      .populate("products.modelName")
      .sort({ orderPlacedAt: -1 });

    res.status(200).json({ orders });
  } catch (err) {
    console.error("❌ Error fetching store orders:", err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

router.post("/change-password", ManagerAuth, async (req, res) => {
  const { oldpassword, newpassword } = req.body;

  const manager = req.manager;
  console.log(manager);

  const isPasswordValid = await bcrypt.compare(oldpassword, manager.password);

  if (!isPasswordValid) {
    return res.status(401).json({ message: "Please make sure your old password matches" });
  }

  const hashedPassword = await bcrypt.hash(newpassword, 10);
  manager.password = hashedPassword;
  await manager.save();

  res.status(201).json({ message: "Password changed successfully" });
});


// router.post('/mark-order-delivered/:orderId', ManagerAuth, async (req, res) => {
//   try {
//     const order = await OrderModel.findById(req.params.orderId).populate('items.modelId');
//     if (!order) return res.status(404).json({ message: "Order not found" });

//     if (order.status === 'Delivered') {
//       return res.status(400).json({ message: "Order is already marked as delivered." });
//     }

//     const store = await StoreModel.findById(order.storeId);
//     if (!store) return res.status(404).json({ message: "Store not found" });

//     for (const item of order.items) {
//       const existingProduct = store.products.find(p =>
//         String(p.modelName) === String(item.modelId._id)
//       );

//       if (existingProduct) {
//         existingProduct.quantity += item.quantity;
//       } else {
//         store.products.push({
//           modelName: item.modelId._id,
//           quantity: item.quantity,
//           lowerLimit: item.threshold,
//           category: item.modelId.category,
//           color: item.modelId.color,
//         });
//       }
//     }

//     order.status = 'Delivered';
//     order.deliveredAt = new Date();

//     await order.save();
//     await store.save();

//     res.status(200).json({ message: "✅ Order marked as delivered and products added to store" });
//   } catch (err) {
//     console.error("❌ Delivery error:", err);
//     res.status(500).json({ message: "Failed to mark order as delivered" });
//   }
// });












router.get('/dashboard-summary', ManagerAuth, async (req, res) => {
  try {
    const storeId = req.manager.storeid;
    const managerId = req.manager._id;

    // Fetch orders related to this store
    const orders = await OrderModel.find({ storeId }).populate('products.modelName');



    //console.log("📦 Order statuses:", orders.map(o => o.status));

    const deliveredOrders = orders.filter(o => o.status === 'Delivered');
    const pendingOrders = orders.filter(o => o.status === 'Pending');
    // or use includes() if multiple pending types


    const totalSales = deliveredOrders.reduce((acc, order) => {
      const orderTotal = order.products.reduce((sum, item) => {
        const cost = item.modelName?.costPrice || 0;
        return sum + item.quantity * cost;
      }, 0);
      return acc + orderTotal;
    }, 0);

    // Fetch store and products
    const store = await StoreModel.findById(storeId).populate('products.modelName');
    const lowStockItems = store.products
      .filter(p => p.quantity < (p.lowerLimit || 10))
      .map(p => `${p.modelName?.modelName} (${p.quantity} left)`);

    const productSales = {};
    for (const order of deliveredOrders) {
      for (const item of order.products) {
        const name = item.modelName?.modelName || 'Unknown';
        productSales[name] = (productSales[name] || 0) + item.quantity;
      }
    }

    const topProducts = Object.entries(productSales)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name]) => name);

    // ✅ Get returns by manager
    const returns = await ReturnModel.find({ managerId });

    res.status(200).json({
      totalSales,
      pendingOrders: pendingOrders.length,
      completedOrders: deliveredOrders.length,
      topProducts,
      lowStockItems,
      totalProducts: store.products.length,
      returns: returns.length,
    });

  } catch (err) {
    console.error("❌ Dashboard summary error:", err);
    res.status(500).json({ message: "Failed to fetch dashboard summary" });
  }
});

router.get("/returns", ManagerAuth, async (req, res) => {
  const returns = await ReturnModel.find({ managerId: req.manager._id }).populate("staffId");
  res.status(200).json({ returns });
});




// router.get('/dashboard-summary', ManagerAuth, async (req, res) => {
//   try {
//     const storeId = req.manager.storeid;

//     const orders = await OrderModel.find({ storeId }).populate('products.modelName');
//     const deliveredOrders = orders.filter(o => o.status === 'Delivered');

//     const totalSales = deliveredOrders.reduce((acc, order) => {
//       const orderTotal = order.products.reduce((sum, item) => {
//         const cost = item.modelName?.costPrice || 0;
//         return sum + item.quantity * cost;
//       }, 0);
//       return acc + orderTotal;
//     }, 0);

//     const pendingOrders = orders.filter(o => o.status !== 'Delivered');

//     const productSales = {};
//     for (const order of deliveredOrders) {
//       for (const item of order.products) {
//         const name = item.modelName?.modelName || 'Unknown';
//         productSales[name] = (productSales[name] || 0) + item.quantity;
//       }
//     }

//     const topProducts = Object.entries(productSales)
//       .sort((a, b) => b[1] - a[1])
//       .slice(0, 3)
//       .map(([name]) => name);

//     const store = await StoreModel.findById(storeId).populate('products.modelName');
//     const lowStockItems = store.products
//       .filter(p => p.quantity < (p.lowerLimit || 10))
//       .map(p => `${p.modelName?.modelName} (${p.quantity} left)`);

//     res.status(200).json({
//       totalSales,
//       pendingOrders: pendingOrders.length,
//       completedOrders: deliveredOrders.length,
//       topProducts,
//       lowStockItems,
//       totalProducts: store.products.length,
//       returns: orders.filter(o => o.status === 'Returned').length,
//       // newCustomers: optional
//     });
//   } catch (err) {
//     console.error("Dashboard summary error:", err);
//     res.status(500).json({ message: "Failed to fetch dashboard summary" });
//   }
// });




// router.get('/report', ManagerAuth, async (req, res) => {
//   try {
//     const manager = req.manager;
//     const store = await StoreModel.findOne({ manager: manager._id }).populate('products.modelName');

//     if (!store) return res.status(404).json({ error: "Store not found" });

//     const totalSold = store.products.reduce((acc, p) => acc + (p.quantitySold || 0), 0);
//     const totalSales = store.products.reduce((acc, p) => {
//       const price = p.modelName?.costPrice || 0;
//       return acc + (p.quantitySold || 0) * price;
//     }, 0);
//     const totalInventoryValue = store.products.reduce((acc, p) => {
//       const price = p.modelName?.costPrice || 0;
//       return acc + (p.quantity || 0) * price;
//     }, 0);
//     const totalOrders = store.orders?.length || 0;

//     // Group sales by category
//     const categoryStats = {};
//     store.products.forEach(p => {
//       const category = p.category || "Other";
//       if (!categoryStats[category]) {
//         categoryStats[category] = {
//           category,
//           quantitySold: 0,
//           revenue: 0,
//         };
//       }
//       categoryStats[category].quantitySold += p.quantitySold || 0;
//       categoryStats[category].revenue += (p.quantitySold || 0) * (p.modelName?.costPrice || 0);
//     });

//     res.json({
//       totalSales,
//       totalOrders,
//       totalSoldProducts: totalSold,
//       totalInventoryValue,
//       categoryStats: Object.values(categoryStats),
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to generate report" });
//   }
// });


router.get('/report', ManagerAuth, async (req, res) => {
  try {
    const manager = req.manager;

    const store = await StoreModel.findOne({ manager: manager._id })
      .populate('products.modelName')
      .populate('orders.order_id');

    if (!store) {
      return res.status(404).json({ error: "Store not found" });
    }

    const totalOrders = store.orders.length;

    const totalSold = store.products.reduce((acc, p) => acc + (p.quantitySold || 0), 0);
    const totalSales = store.products.reduce((acc, p) => {
      const price = p.modelName?.costPrice || 0;
      return acc + (p.quantitySold || 0) * price;
    }, 0);

    const totalInventoryValue = store.products.reduce((acc, p) => {
      const price = p.modelName?.costPrice || 0;
      return acc + (p.quantity || 0) * price;
    }, 0);

    const categoryStats = {};
    store.products.forEach(p => {
      const category = p.category || "Uncategorized";
      if (!categoryStats[category]) {
        categoryStats[category] = {
          category,
          quantitySold: 0,
          revenue: 0,
        };
      }
      categoryStats[category].quantitySold += p.quantitySold || 0;
      categoryStats[category].revenue += (p.quantitySold || 0) * (p.modelName?.costPrice || 0);
    });

    res.json({
      totalSales,
      totalOrders,
      totalSoldProducts: totalSold,
      totalInventoryValue,
      categoryStats: Object.values(categoryStats),
    });

  } catch (err) {
    console.error("Error generating report:", err);
    res.status(500).json({ error: "Failed to generate report" });
  }
});

router.get('/report/download', ManagerAuth, async (req, res) => {
  try {
    const manager = req.manager;

    const store = await StoreModel.findOne({ manager: manager._id })
      .populate('products.modelName');

    if (!store) return res.status(404).json({ error: "Store not found" });

    const productReport = store.products.map(p => ({
      modelName: p.modelName?.modelName || "Unknown Model",
      category: p.category || "N/A",
      quantityInStock: p.quantity,
      quantitySold: p.quantitySold,
      costPrice: p.modelName?.costPrice || 0,
      totalRevenue: (p.quantitySold || 0) * (p.modelName?.costPrice || 0),
    }));

    const fields = ['modelName', 'category', 'quantityInStock', 'quantitySold', 'costPrice', 'totalRevenue'];

    // ✅ Fix: Use dynamic import for json2csv
    const { Parser } = await import('json2csv');
    const json2csv = new Parser({ fields });
    const csv = json2csv.parse(productReport);

    res.header('Content-Type', 'text/csv');
    res.attachment('store_sales_report.csv');
    return res.send(csv);
  } catch (error) {
    console.error("CSV Generation Error:", error);
    return res.status(500).json({ error: "Failed to generate CSV report" });
  }
});

router.get("/logout", ManagerAuth, (req, res) => {
  res.clearCookie("managertoken", {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  });

  res.status(200).json({ message: "Logged out successfully." });
});

export default router;
