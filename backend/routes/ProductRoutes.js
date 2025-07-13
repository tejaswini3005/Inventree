// routes/ProductRoutes.js
import express from 'express';
import ProductModel from '../models/ProductModel.js';
import StoreModel from '../models/StoreModel.js';
import { ManagerAuth } from '../middlewares/ManagerAuth.js';

const router = express.Router();

// GET all products grouped by category
// router.get('/',  ManagerAuth, async (req, res) => {
//   try {
//     const products = await ProductModel.find();
//     const grouped = products.reduce((acc, product) => {
//       if (!acc[product.category]) acc[product.category] = [];
//       acc[product.category].push(product);
//       return acc;
//     }, {});
//     res.status(200).json({grouped, user : req.manager});
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching products", error });
//   }
// });

router.get('/', ManagerAuth, async (req, res) => {
  try {
    const products = await ProductModel.find();

    const grouped = products.reduce((acc, product) => {
      if (!acc[product.category]) acc[product.category] = [];
      acc[product.category].push(product);
      return acc;
    }, {});

    // Fetch the store linked to this manager
    const store = await StoreModel.findById(req.manager.storeid);

    res.status(200).json({
      grouped,
      user: {
        _id: req.manager._id,
        storeId: req.manager.storeid,
        address: store?.address || 'Unknown Address'
      }
    });
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ message: "Error fetching products", error });
  }
});

router.get('/returns-request', ManagerAuth, async (req, res) => {
  try {
    const store = await StoreModel.findById(req.manager.storeid).populate('products.modelName');

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    // Filter products that are actually available in the store (quantity > 0)
    const availableProducts = store.products.filter(p => p.quantity > 0);

    // Group products by category
    const grouped = availableProducts.reduce((acc, p) => {
      const category = p.category || p.modelName?.category || 'Uncategorized';
      if (!acc[category]) acc[category] = [];

      acc[category].push({
        _id: p.modelName._id,
        modelName: p.modelName.modelName,
        costPrice: p.modelName.costPrice,
        quantity: p.quantity,
        category
      });

      return acc;
    }, {});

    res.status(200).json(grouped);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ message: "Error fetching store products", error });
  }
});


export default router;