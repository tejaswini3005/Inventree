import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/db.js';
import AdminRoutes from "./routes/LoginRoutes.js";
import StaffRoutes from "./routes/StaffRoutes.js";
import StoreManagerRoutes from "./routes/StoreManagerRoutes.js";
import AddStoreRoutes from './routes/AddStore.js';
import PendingRequestRoutes from './routes/PendingRequestRoutes.js';
import NotificationAndLogs from "./routes/NotificationAndLogs.js";
import ProductRoutes from './routes/ProductRoutes.js';
import OrderRoutes from './routes/OrderRoutes.js'; // adjust path

const app = express();

connectDB();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use('/admin', AdminRoutes);
app.use('/admin', AddStoreRoutes);
app.use('/storemanager', StoreManagerRoutes);
app.use('/staff', StaffRoutes);
app.use("/notification-logs", NotificationAndLogs);
app.use('/api/products', ProductRoutes);
app.use('/api/orders', OrderRoutes); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});