import express from 'express';
import mongoose from 'mongoose';
import OrderModel from '../models/OrderModel.js';

const router = express.Router();

// ✅ POST: Place New Order (Store Manager)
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
        expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // +7 days
        receivedOn: null
      };
    });

    const newOrder = new OrderModel({
      orderPlacedAt: new Date(),
      initiatedBy,
      storeId,
      cost,
      address,
      status: 'Pending', // ✅ match enum casing
      products: transformedProducts
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error("Order Save Error:", err);
    res.status(500).json({ error: "Failed to place order", details: err.message });
  }
});

// ✅ GET: Fetch All Orders (Admin + Manager)
// ✅ Order routes file
router.get("/", async (req, res) => {
  try {
    const orders = await OrderModel.find()
      .populate("initiatedBy", "name")
      .populate("products.modelName", "modelName category")  // ✅ this line is key
      .sort({ orderPlacedAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// ✅ PUT: Update Order (Admin - Accept/Reject or Manager - Edit)
// PUT /api/orders/:id
router.put("/:id", async (req, res) => {
  try {
    const updated = await OrderModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

// ✅ DELETE: Remove Order (Manager)
router.delete('/:id', async (req, res) => {
  try {
    const deletedOrder = await OrderModel.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    console.error("Order Delete Error:", err);
    res.status(500).json({ error: "Failed to delete order" });
  }
});

// ✅ PATCH: Confirm Delivery (Store Manager)
router.patch('/:id/deliver', async (req, res) => {
  try {
    const order = await OrderModel.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.status = 'Delivered';
    order.products.forEach(prod => {
      prod.receivedOn = new Date();
    });

    await order.save();
    res.json(order);
  } catch (err) {
    console.error("Order Deliver Error:", err);
    res.status(500).json({ error: "Failed to mark as delivered" });
  }
});

export default router;
