import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoute.js";
import clientRouter from "./routes/clientRoute.js";
import projectRouter from "./routes/projectRoute.js";
import dashboardRouter from "./routes/dashboardRoute.js";


const app=express();
app.use(express.json());
app.use(cors({
    origin:process.env.CLIENT_URI,
    credentials:true
}));

app.use(cookieParser());

app.get("/",(req,res)=>{
    res.send("ClientFlow API is running");
});

app.use("/api/auth",authRouter);
app.use("/api/client",clientRouter);
app.use("/api/project",projectRouter);
app.use("/api/dashboard",dashboardRouter);


export default app;

