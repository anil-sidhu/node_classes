import express from "express";

import userRoutes from './routes/userRoutes.js'
import productRoutes from "./routes/productRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";


const app = express();
app.use(express.json()); 
app.use(express.urlencoded())
 
app.use(userRoutes);
app.use(productRoutes)
app.use(studentRoutes)

app.listen(4500)