import express from 'express';
import { RoleAuth } from '../middlewares/RoleAuth.js';
import InventoryModel from '../models/InventoryModel.js';
import StoreModel from '../models/StoreModel.js';
import NotificationModel from '../models/NotificationModel.js';
import LogsModel from '../models/LogsModel.js';
import ProductModel from '../models/ProductModel.js';
const router = express.Router();

router.get("/notification", RoleAuth, async (req, res) => {
  try {
    let notificationIds = [];
    let user = null;
    if (req.admin) {
      const inventory = await InventoryModel.findOne();
      if (!inventory) return res.status(404).json({ message: "Inventory not found" });

      notificationIds = inventory.notifications.map(n => n.notification_id);
      user = "admin";

    } 

    else if(req.staff) {
      const staff = req.staff;

      notificationIds = staff.notifications;
      user = "staff";            
    }
    
    else {
      const store = await StoreModel.findById(req.manager.storeid);
      if (!store) return res.status(404).json({ message: "Store not found" });

      notificationIds = store.notifications.map(n =>
        n.notification_id ? n.notification_id : n._id
      ).filter(id => id);

      user = "manager";
    }

    const notifications = await NotificationModel.find({
      _id: { $in: notificationIds },
    }).sort({ createdAt: -1 });

    res.status(200).json({ notifications, user });
  } catch (e) {
    console.error("Notification fetch error:", e);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/logs", RoleAuth, async (req, res) => {
  try {
    let logIds = [];
    let user = "";

    if (req.admin) {
      const inventory = await InventoryModel.findOne();
      if (!inventory) return res.status(404).json({ message: "Inventory not found" });

      user = "admin";
      logIds = inventory.logs.map(l => l.logs_id);
    } else {
      const store = await StoreModel.findById(req.manager.storeid);
      if (!store) return res.status(404).json({ message: "Store not found" });

      user = "manager";
      logIds = store.logs.map(l => l.logs_id);
    }

    const logs = await LogsModel.find({
      _id: { $in: logIds },
    }).sort({ createdAt: -1 });

    res.status(200).json({ logs, user });

  } catch (e) {
    console.error("Logs fetch error:", e);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.patch('/:id/deliver', async (req, res) => {
  try {
    const order = await OrderModel.findById(req.params.id).populate('products.modelName');

    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.status = 'Delivered';
    order.deliveryStatus = 'Fulfilled';
    order.products.forEach(prod => {
      prod.receivedOn = new Date();
    });

    await order.save();

    for (const prod of order.products) {
      const productData = {
        companyName: prod.modelName.companyName || 'Unknown',
        modelName: prod.modelName.modelName,
        category: prod.modelName.category,
        costPrice: prod.modelName.costPrice || 0,
        manufacturingDate: new Date(),
        color: prod.modelName.color || 'Unknown'
      };

      const newProduct = new ProductModel(productData);
      await newProduct.save();
    }

    res.json({ message: 'Order marked as delivered and products added to inventory', order });
  } catch (err) {
    console.error("Order Deliver Error:", err);
    res.status(500).json({ error: "Failed to mark as delivered" });
  }
});

export default router;