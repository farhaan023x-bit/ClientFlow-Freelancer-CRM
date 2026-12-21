import express from "express";
import { registerUser,loginUser, getMe, logout } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const authRouter=express.Router();
authRouter.post("/register",registerUser);
authRouter.post("/login",loginUser);
authRouter.get("/me",authMiddleware,getMe);
authRouter.get("/logout",logout)


export default authRouter;