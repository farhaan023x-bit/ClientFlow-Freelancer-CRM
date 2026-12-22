import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createProject, deleteProject, getAllProject, getSingleProject, updateProject } from "../controllers/projectController.js";

const projectRouter=express.Router();

projectRouter.post("/createProject",authMiddleware,createProject);
projectRouter.get("/getAllproject",authMiddleware,getAllProject);
projectRouter.get("/getSingleProject/:id",authMiddleware,getSingleProject);
projectRouter.put("/updateProject/:id",authMiddleware,updateProject);
projectRouter.delete("/deleteProject/:id",authMiddleware,deleteProject);

export default projectRouter;