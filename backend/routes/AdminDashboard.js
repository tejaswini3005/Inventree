import express from 'express';
import ProductModel from '../models/ProductModel.js';
import OrderModel from '../models/OrderModel.js';
import StaffModel from '../models/StaffModel.js';
import StoreModel from '../models/StoreModel.js';
import InventoryModel from '../models/InventoryModel.js';
import { AdminAuth } from '../middlewares/AdminAuth.js';

const router = express.Router();

router.get('/dashboard-stats', AdminAuth, async (req, res) => {
  try {
    const totalProducts = await ProductModel.countDocuments();
    const totalOrders = await OrderModel.countDocuments();
    const totalStaff = await StaffModel.countDocuments();
    const totalStores = await StoreModel.countDocuments();

    const recentOrders = await OrderModel.find()
      .sort({ orderPlacedAt: -1 })
      .limit(5)
      .populate('products.modelName', 'modelName')
      .select('_id status cost orderPlacedAt products');

    const categoryDistribution = await ProductModel.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $project: { _id: 0, category: "$_id", count: 1 } }
    ]);

    const currentYear = new Date().getFullYear();
    const rawMonthlyOrders = await OrderModel.aggregate([
      {
        $match: {
          orderPlacedAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`)
          }
        }
      },
      {
        $group: {
          _id: { $month: "$orderPlacedAt" },
          orders: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const formattedMonthlyOrders = monthNames.map((month, index) => {
      const found = rawMonthlyOrders.find(m => m._id === index + 1);
      return {
        month,
        orders: found ? found.orders : 0,
      };
    });

    const inventory = await InventoryModel.find().lean();

    let lowStockProducts = [];
    inventory.forEach(inv => {
      const lowStock = inv.products.filter(p => p.status === 'LOW_STOCK');
      lowStock.forEach(p => {
        lowStockProducts.push({
          modelId: p.modelName,
          quantity: p.quantity,
          category: p.category
        });
      });
    });

    const populatedProducts = await Promise.all(
      lowStockProducts.map(async (p) => {
        const product = await ProductModel.findById(p.modelId).select('modelName');
        return {
          modelName: product?.modelName || 'Unknown',
          quantity: p.quantity,
          category: p.category || 'Uncategorized'
        };
      })
    );

    res.status(200).json({
      totalProducts,
      totalOrders,
      totalStaff,
      totalStores,
      recentOrders: recentOrders.map(order => ({
        id: order._id,
        status: order.status,
        cost: order.cost,
        date: order.orderPlacedAt,
        products: order.products.map(p => ({
          modelName: p.modelName?.modelName || 'N/A',
          quantity: p.quantity
        }))
      })),
      categoryDistribution,
      monthlyOrders: formattedMonthlyOrders,
      lowStockProducts: populatedProducts
    });
  } catch (err) {
    console.error('❌ Dashboard stats fetch error:', err);
    res.status(500).json({ message: 'Failed to fetch dashboard stats' });
  }
});

export default router;
