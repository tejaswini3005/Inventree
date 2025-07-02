import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import connectDB from './config/db.js';
import AdminRoutes from "./routes/LoginRoutes.js";
import StaffRoutes from "./routes/StaffRoutes.js";
import StoreManagerRoutes from "./routes/StoreManagerRoutes.js";
import AddStoreRoute from './routes/AddStore.js';
//import StoreManagerAuthRoute from './routes/StoreManagerRoutes.js';



//import ProductModel from './models/ProductModel.js';
//import InventoryModel from './models/InventoryModel.js';
const app = express();

connectDB();

app.use(cookieParser());
app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true, 
}));


app.use("/admin", AdminRoutes);
app.use("/storemanager", StoreManagerRoutes);
app.use("/staff", StaffRoutes);
app.use('/admin', AddStoreRoute); // Merges under /admin/add-store
 // /storemanager/login


app.listen(process.env.PORT, () => {
  console.log(`Server listening`);
});