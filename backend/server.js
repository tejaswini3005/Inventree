import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true, 
}));

dotenv.config();

app.get("/", (req, res) => {
    res.send("hello world");
});

app.listen(process.env.PORT, () => {
  console.log(`Server listening`);
});