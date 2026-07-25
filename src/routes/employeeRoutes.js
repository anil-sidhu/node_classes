import express from "express";
import { employee } from "../controllers/employeeController.js";
const employeeRoutes= express.Router();
employeeRoutes.get("/employee",employee)

export default employeeRoutes;

