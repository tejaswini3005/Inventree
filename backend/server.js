import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/db.js';
import AdminRoutes from './routes/LoginRoutes.js';
import AddStoreRoutes from './routes/AddStore.js';
import StoreManagerRoutes from './routes/StoreManagerRoutes.js';
import StaffRoutes from './routes/StaffRoutes.js';
import NotificationAndLogs from './routes/NotificationAndLogs.js';
import ProductRoutes from './routes/ProductRoutes.js';
import OrderRoutes from './routes/OrderRoutes.js';
import ReturnRoutes from "./routes/ReturnRoutes.js";
import ForgotPassword from './routes/ForgotPassword.js';
import StaffDashboardRoutes from './routes/StaffDashboardRoutes.js';
import managerDashboard from './routes/managerDashboard.js';
import AdminDashboard from './routes/AdminDashboard.js'; 
import SalesReport from './routes/SalesReport.js';


const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use('/admin', AdminRoutes);
app.use('/admin', AddStoreRoutes); 
app.use('/storemanager', StoreManagerRoutes);
app.use('/staff', StaffRoutes);
app.use('/notification-logs', NotificationAndLogs);
app.use('/api/products', ProductRoutes);
app.use('/api/orders', OrderRoutes);
app.use("/api/returns", ReturnRoutes);
app.use("/forgot", ForgotPassword);
app.use('/staff/dashboard', StaffDashboardRoutes);
app.use('/api/manager', managerDashboard);
app.use('/admin', AdminDashboard);
app.use('/admin', SalesReport);


app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
