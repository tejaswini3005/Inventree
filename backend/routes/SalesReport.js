import express from 'express';
import OrderModel from '../models/OrderModel.js';
import ProductModel from '../models/ProductModel.js';

const router = express.Router();

router.get('/sales-report', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let dateFilter = {};
    if (startDate && endDate) {
      dateFilter.orderPlacedAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const orders = await OrderModel.find(dateFilter, 'cost products orderPlacedAt');
    const totalSales = orders.reduce((sum, order) => sum + order.cost, 0);
    const totalOrders = orders.length;

    const soldProductsCount = await OrderModel.aggregate([
      { $match: dateFilter },
      { $unwind: '$products' },
      { $group: { _id: null, totalSold: { $sum: '$products.quantity' } } },
    ]);
    const totalSoldProducts = soldProductsCount[0]?.totalSold || 0;

    const categoryStats = await ProductModel.aggregate([
      { $group: { _id: '$category', value: { $sum: 1 } } },
      { $project: { _id: 0, name: '$_id', value: 1 } },
    ]);

    res.status(200).json({
      totalSales,
      totalOrders,
      totalSoldProducts,
      categoryStats,
    });
  } catch (err) {
    console.error('❌ Sales report fetch error:', err);
    res.status(500).json({ message: 'Failed to load sales report' });
  }
});

export default router;
