import express from 'express';
import mongoose from 'mongoose';
import OrderModel from '../models/OrderModel.js';
import ProductModel from '../models/ProductModel.js';
import StoreModel from '../models/StoreModel.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { initiatedBy, storeId, address, cost, orders } = req.body;

    if (!initiatedBy || !storeId || !address || !orders || !Array.isArray(orders)) {
      return res.status(400).json({ error: "Missing or invalid required fields." });
    }

    const transformedProducts = orders.map(order => {
      if (!mongoose.Types.ObjectId.isValid(order.modelName)) {
        throw new Error(`Invalid product ObjectId: ${order.modelName}`);
      }

      return {
        modelName: new mongoose.Types.ObjectId(order.modelName),
        quantity: order.quantity,
        expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        receivedOn: null
      };
    });

    const newOrder = new OrderModel({
      orderPlacedAt: new Date(),
      initiatedBy,
      storeId,
      cost,
      address,
      status: 'Pending',
      products: transformedProducts
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error("❌ Order Save Error:", err);
    res.status(500).json({ error: "Failed to place order", details: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const orders = await OrderModel.find()
      .populate("initiatedBy", "name")
      .populate("products.modelName", "modelName category companyName costPrice manufacturingDate dimensions color")
      .sort({ orderPlacedAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const order = await OrderModel.findById(req.params.id).populate("products.modelName");

    if (!order) return res.status(404).json({ error: "Order not found" });

    order.status = status;
    await order.save();

    if (status === "Delivered") {
      try {
        await insertProductsIntoInventory(order);
      } catch (e) {
        console.warn("⚠️ Inventory insert failed:", e.message);
      }
    }

    res.json(order);
  } catch (err) {
    console.error("❌ Order Update Error:", err);
    res.status(500).json({ error: "Update failed", details: err.message });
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

    try {
      await insertProductsIntoInventory(order);
    } catch (err) {
      //console.warn("⚠️ Inventory insert failed during delivery:", err.message);
    }

    res.json({ message: '✅ Order marked as delivered', order });
  } catch (err) {
    console.error("❌ Order Deliver Error:", err); 
    res.status(500).json({ error: "Failed to mark as delivered", details: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedOrder = await OrderModel.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json({ message: "🗑️ Order deleted successfully" });
  } catch (err) {
    console.error("❌ Order Delete Error:", err);
    res.status(500).json({ error: "Failed to delete order" });
  }
});
const insertProductsIntoInventory = async (order) => {
  const store = await StoreModel.findById(order.storeId);
  if (!store) throw new Error("Store not found");

  if (!Array.isArray(store.products)) {
    store.products = [];
  }

  for (let item of order.products) {
    const productInfo = item.modelName;

    if (!productInfo || !productInfo._id) {
      console.warn("⚠️ Skipping invalid product in inventory insert:", item);
      continue;
    }

    const existingIndex = store.products.findIndex(
      (p) => p.modelName && p.modelName.toString() === productInfo._id.toString()
    );

    if (existingIndex !== -1) {
      store.products[existingIndex].quantity += item.quantity;
    } else {
      store.products.push({
        modelName: productInfo._id,
        quantity: item.quantity,
        color: productInfo.color || 'Unknown',
        category: productInfo.category || 'General',
        lowerLimit: 0,
        status: 'IN_STOCK',
      });
    }
  }

  await store.save();
};


export default router;
