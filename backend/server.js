import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import LoginRoutes from "./routes/LoginRoutes.js";
import bcrypt from 'bcrypt';
import AdminModel from './models/AdminModel.js';
const app = express();

connectDB();

app.use(cookieParser());
app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true, 
}));

dotenv.config();

app.get("/", async (req, res) => {
    const username = "vaishnavi84";
    const password = "vvs2485@";

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await AdminModel.create({
        username,
        password : hashedPassword
    });

    res.send("Done!");
});

app.use("/admin", LoginRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server listening`);
});