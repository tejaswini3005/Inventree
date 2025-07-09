import express from 'express';
import Order from '../models/OrderModel.js';
import Product from '../models/ProductModel.js'; 


const router = express.Router();

router.get('/dashboard-summary', async (req, res) => {
  try {

    const orders = await Order.find().populate('products.modelName');
    const products = await Product.find();

    const deliveredOrders = orders.filter(o => o.status === 'Delivered');
    const totalSales = deliveredOrders.reduce((acc, order) => {
      const orderTotal = order.products.reduce((sum, item) => {
        const cost = item.modelName?.costPrice || 0;
        return sum + item.quantity * cost;
      }, 0);
      return acc + orderTotal;
    }, 0);

    const pendingOrders = orders.filter(o => o.status !== 'Delivered');

    const productSalesMap = {};
    for (let order of deliveredOrders) {
      for (let item of order.products) {
        const name = item.modelName?.modelName;
        if (name) productSalesMap[name] = (productSalesMap[name] || 0) + item.quantity;
      }
    }

    const topProducts = Object.entries(productSalesMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name]) => name);

    const lowStockItems = products
      .filter(p => p.quantity < 10)
      .map(p => `${p.modelName} (${p.quantity} left)`);

    res.status(200).json({
      totalSales,
      pendingOrders: pendingOrders.length,
      completedOrders: deliveredOrders.length,
      topProducts,
      lowStockItems,
      totalProducts: products.length,
      returns: orders.filter(o => o.status === 'Returned').length,
    });
  } catch (err) {
    console.error('Dashboard fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

export default router;
