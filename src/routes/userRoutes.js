import express from "express"
import { addUser, user,addUserUI ,dbUsers} from "../controllers/userController.js";
const userRoutes= express.Router();

userRoutes.post("/user",addUser);
userRoutes.get("/userUI",addUserUI);
userRoutes.get("/user",user);
userRoutes.get("/db",dbUsers);


export default userRoutes