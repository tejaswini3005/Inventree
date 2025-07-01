import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import connectDB from './config/db.js';
import AdminRoutes from "./routes/LoginRoutes.js";
import StaffRoutes from "./routes/StaffRoutes.js";
import StoreManagerRoutes from "./routes/StoreManagerRoutes.js";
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

app.listen(process.env.PORT, () => {
  console.log(`Server listening`);
});