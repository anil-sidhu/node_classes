import express from "express";
import { product } from "../controllers/productController.js";
const productRoutes= express.Router();
productRoutes.get("/product",product)

export default productRoutes;

