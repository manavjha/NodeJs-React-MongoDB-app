
import express from 'express';
import dotenv from 'dotenv';

import mongoose from "mongoose";
import userroutes from "./Routes/user.js";
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],  
}));



const port = process.env.PORT || 3000;


 const dbconnection = async () => {
    try {
       await mongoose.connect(process.env.DB_URI);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
}
dbconnection()
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Hello World!!!!!');
});

app.use('/api', userroutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});