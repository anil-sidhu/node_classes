import express from "express";
import { getStudent,addStudent, deleteStudent,updateStudent } from "../controllers/studentController.js";
const studentRoutes= express.Router();

studentRoutes.get("/student",getStudent);
studentRoutes.post("/student",addStudent);
studentRoutes.delete("/student",deleteStudent);
studentRoutes.put("/student",updateStudent);




export default studentRoutes;

