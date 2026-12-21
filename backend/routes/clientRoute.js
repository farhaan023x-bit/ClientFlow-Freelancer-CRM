import express from "express";
import { createClient, deleteClient, getClient, updateClient } from "../controllers/clientController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const clientRouter=express.Router();
clientRouter.post("/createClient",authMiddleware,createClient);
clientRouter.get("/getClient",authMiddleware,getClient);
clientRouter.put("/updateClient/:id",authMiddleware,updateClient);
clientRouter.delete("/deleteClient/:id",authMiddleware,deleteClient)

export default clientRouter;
