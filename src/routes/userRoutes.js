import express from "express"
import { addUser, user,addUserUI } from "../controllers/userController.js";
const userRoutes= express.Router();

userRoutes.post("/user",addUser);
userRoutes.get("/userUI",addUserUI);
userRoutes.get("/user",user);

export default userRoutes