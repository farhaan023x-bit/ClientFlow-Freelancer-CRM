import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getDashboardStats, getRecentProject, getUpcomingDeadlines } from "../controllers/dashboardController.js";

const dashboardRouter=express.Router();

dashboardRouter.get("/stats",authMiddleware,getDashboardStats);
dashboardRouter.get("/recentProject",authMiddleware,getRecentProject);
dashboardRouter.get("/deadlines",authMiddleware,getUpcomingDeadlines);

export default dashboardRouter;