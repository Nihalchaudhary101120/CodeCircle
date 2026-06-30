import express from "express"
import cors from 'cors';
import connectDB from './config/db.js';

connectDB();
const app = express();
app.use(express.json());


app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

const port = 3000;
app.listen(port, () => (`server running at port ${port}`));