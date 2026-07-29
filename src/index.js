import express from "express";

// import userRoutes from './routes/userRoutes.js'
// import productRoutes from "./routes/productRoutes.js";
// import studentRoutes from "./routes/studentRoutes.js";
import employeeRoutes from './routes/employeeRoutes.js';
import connectDB from '../src/utils/mongoConfig.js'
const app = express();
app.use(express.json()); 
app.use(express.urlencoded())
//  connectDB()
// app.use(userRoutes);
// app.use(productRoutes)
// app.use(studentRoutes)
app.use(employeeRoutes)


app.listen(4500)