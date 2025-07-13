import express from 'express';
import mongoose from 'mongoose';
import OrderModel from '../models/OrderModel.js';
import ProductModel from '../models/ProductModel.js';
import StoreModel from '../models/StoreModel.js';
import InventoryModel from '../models/InventoryModel.js';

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

// const insertProductsIntoInventory = async (order) => {
//   const store = await StoreModel.findById(order.storeId);
//   if (!store) throw new Error("Store not found");

//   if (!Array.isArray(store.products)) {
//     store.products = [];
//   }

//   for (let item of order.products) {
//     const productInfo = item.modelName;

//     if (!productInfo || !productInfo._id) {
//       console.warn("⚠️ Skipping invalid product in inventory insert:", item);
//       continue;
//     }

//     const existingIndex = store.products.findIndex(
//       (p) => p.modelName && p.modelName.toString() === productInfo._id.toString()
//     );

//     if (existingIndex !== -1) {
//       store.products[existingIndex].quantity += item.quantity;
//     } else {
//       store.products.push({
//         modelName: productInfo._id,
//         quantity: item.quantity,
//         color: productInfo.color || 'Unknown',
//         category: productInfo.category || 'General',
//         lowerLimit: 0,
//         status: 'IN_STOCK',
//       });
//     }
//   }

//   await store.save();
// };

// const insertProductsIntoInventory = async (order) => {

//   const store = await StoreModel.findById(order.storeId);
//   if (!store) throw new Error("Store not found");

//   const inventory = await InventoryModel.findOne();

//   for (const item of order.products) {
//     const { modelName, quantity } = item;

//     const productDetails = await ProductModel.findById(modelName);

//     if (!productDetails) throw new Error(`Product ${modelName} not found`);

//     const existingStoreProduct = store.products.find(p => p.modelName.toString() === modelName.toString());

//     if (existingStoreProduct) {
//       existingStoreProduct.quantity += quantity;

//       if (existingStoreProduct.quantity <= existingStoreProduct.lowerLimit) {
//         existingStoreProduct.status = 'LOW_STOCK';
//       } else {
//         existingStoreProduct.status = 'IN_STOCK';
//       }

//     } else {

//       const newQuantity = quantity;

//       store.products.push({
//         modelName: modelName,
//         quantity: quantity,
//         category: productDetails.category,
//         lowerLimit: 5,
//         color: productDetails.color || '',
//         status:
//           newQuantity <= 0
//             ? 'OUT_OF_STOCK'
//             : newQuantity <= lowerLimit
//               ? 'LOW_STOCK'
//               : 'IN_STOCK'
//       });
//     }

//     const inventoryProduct = inventory.products.find(p => p.modelName.toString() === modelName.toString());

//     if (inventoryProduct) {
//       inventoryProduct.quantity = Math.max(inventoryProduct.quantity - quantity, 0);

//       if (inventoryProduct.quantity <= 0) {
//         inventoryProduct.status = 'OUT_OF_STOCK';
//       } else if (inventoryProduct.quantity <= 5) {
//         inventoryProduct.status = 'LOW_STOCK';
//       } else {
//         inventoryProduct.status = 'IN_STOCK';
//       }

//     } else {
//       console.warn(`Product ${modelName} not found in inventory`);
//     }
//   }
//   await store.save();
//   await inventory.save();
// };

// const insertProductsIntoInventory = async (order) => {
//   const store = await StoreModel.findById(order.storeId);
//   if (!store) throw new Error("Store not found");

//   const inventory = await InventoryModel.findOne();
//   if (!inventory) throw new Error("Inventory not found");

//   let storeModified = false;
//   let inventoryModified = false;

//   // Optional debug
//   console.log("🧾 Inventory products:", inventory.products.map(p => ({
//     id: p.modelName?.toString?.(),
//     quantity: p.quantity
//   })));

//   for (const item of order.products) {
//     // Normalize modelId: handle populated object or ObjectId or string
//     const modelId = item.modelName instanceof mongoose.Types.ObjectId
//       ? item.modelName.toString()
//       : item.modelName._id?.toString?.() || item.modelName.toString();

//     const quantity = item.quantity;

//     // Get full product details
//     const productDetails = await ProductModel.findById(modelId);
//     if (!productDetails) throw new Error(`Product ${modelId} not found`);

//     // === STORE UPDATE ===
//     const existingStoreProduct = store.products.find(
//       p => p.modelName?.toString?.() === modelId
//     );

//     if (existingStoreProduct) {
//       existingStoreProduct.quantity += quantity;

//       if (existingStoreProduct.quantity <= 0) {
//         existingStoreProduct.status = 'OUT_OF_STOCK';
//       } else if (existingStoreProduct.quantity <= existingStoreProduct.lowerLimit) {
//         existingStoreProduct.status = 'LOW_STOCK';
//       } else {
//         existingStoreProduct.status = 'IN_STOCK';
//       }

//     } else {
//       const lowerLimit = 5;
//       const status =
//         quantity <= 0 ? 'OUT_OF_STOCK' :
//           quantity <= lowerLimit ? 'LOW_STOCK' :
//             'IN_STOCK';

//       store.products.push({
//         modelName: new mongoose.Types.ObjectId(modelId),
//         quantity,
//         category: productDetails.category,
//         lowerLimit,
//         color: productDetails.color || '',
//         status
//       });
//     }

//     storeModified = true;

//     // === INVENTORY UPDATE ===
//     const inventoryProduct = inventory.products.find(
//       p => p.modelName?.toString?.() === modelId
//     );

//     if (inventoryProduct) {
//       inventoryProduct.quantity = Math.max(inventoryProduct.quantity - quantity, 0);

//       if (inventoryProduct.quantity <= 0) {
//         inventoryProduct.status = 'OUT_OF_STOCK';
//       } else if (inventoryProduct.quantity <= 5) {
//         inventoryProduct.status = 'LOW_STOCK';
//       } else {
//         inventoryProduct.status = 'IN_STOCK';
//       }

//       inventoryModified = true;
//     } else {
//       console.warn(`⚠️ Product ${modelId} not found in inventory`);
//     }
//   }

//   // Save changes
//   if (storeModified) {
//     store.markModified('products');
//     await store.save();
//   }

//   if (inventoryModified) {
//     inventory.markModified('products');
//     inventory.updatedAt = new Date();
//     await inventory.save();
//   }
// };


const insertProductsIntoInventory = async (order) => {
  const store = await StoreModel.findById(order.storeId);
  if (!store) throw new Error("Store not found");

  const inventory = await InventoryModel.findOne();
  if (!inventory) throw new Error("Inventory not found");

  let storeModified = false;
  let inventoryModified = false;

  // Optional debug: List all inventory product IDs
  console.log("🧾 Inventory products:", inventory.products.map(p => ({
    id: p.modelName?.toString?.(),
    quantity: p.quantity
  })));

  for (const item of order.products) {
    // Normalize model ID
    const modelId = item.modelName?._id?.toString?.() || item.modelName?.toString?.();
    const modelObjectId = new mongoose.Types.ObjectId(modelId);
    const quantity = item.quantity;

    const productDetails = await ProductModel.findById(modelObjectId);
    if (!productDetails) throw new Error(`Product ${modelId} not found`);

    // === STORE UPDATE ===
    const existingStoreProduct = store.products.find(
      p => p.modelName?.toString?.() === modelId
    );

    if (existingStoreProduct) {
      existingStoreProduct.quantity += quantity;

      if (existingStoreProduct.quantity <= 0) {
        existingStoreProduct.status = 'OUT_OF_STOCK';
      } else if (existingStoreProduct.quantity <= existingStoreProduct.lowerLimit) {
        existingStoreProduct.status = 'LOW_STOCK';
      } else {
        existingStoreProduct.status = 'IN_STOCK';
      }

    } else {
      const lowerLimit = 5;
      const newStatus =
        quantity <= 0 ? 'OUT_OF_STOCK' :
          quantity <= lowerLimit ? 'LOW_STOCK' : 'IN_STOCK';

      store.products.push({
        modelName: modelObjectId,
        quantity,
        category: productDetails.category,
        lowerLimit,
        color: productDetails.color || '',
        status: newStatus
      });
    }

    storeModified = true;

    // === INVENTORY UPDATE ===
    const inventoryProduct = inventory.products.find(p =>
      p.modelName?.equals(modelObjectId)
    );

    if (inventoryProduct) {
      inventoryProduct.quantity = Math.max(inventoryProduct.quantity - quantity, 0);

      if (inventoryProduct.quantity <= 0) {
        inventoryProduct.status = 'OUT_OF_STOCK';
      } else if (inventoryProduct.quantity <= 5) {
        inventoryProduct.status = 'LOW_STOCK';
      } else {
        inventoryProduct.status = 'IN_STOCK';
      }

      inventoryModified = true;
    } else {
      console.warn(`⚠️ Product ${modelId} not found in inventory`);
    }
  }

  // Save updates if necessary
  if (storeModified) {
    store.markModified('products');
    await store.save();
  }

  if (inventoryModified) {
    inventory.markModified('products');
    inventory.updatedAt = new Date();
    await inventory.save();
  }
};


export default router;
