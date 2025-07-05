// routes/ProductRoutes.js
import express from 'express';
import ProductModel from '../models/ProductModel.js';

const router = express.Router();

// GET all products grouped by category
router.get('/', async (req, res) => {
  try {
    const products = await ProductModel.find();
    const grouped = products.reduce((acc, product) => {
      if (!acc[product.category]) acc[product.category] = [];
      acc[product.category].push(product);
      return acc;
    }, {});
    res.status(200).json(grouped);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
});



export default router;
