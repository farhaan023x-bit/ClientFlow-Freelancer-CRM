import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import router from "./routes/authRoute.js";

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

app.use("/api/auth",router);


export default app;

