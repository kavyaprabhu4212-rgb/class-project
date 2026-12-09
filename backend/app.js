import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";

import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js"

const app=express();

app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));
//read json data from request body
app.use(express.json());
app.use("/api/ai",aiRouter)
//Read cookies
app.use(cookieParser());
//add security header
app.use(helmet());
//simple api route
app.use("/api/students",studentRouter);
app.get("/api/student",(req,res)=>
{
    res.json({
        "message":"student api routes"
    })
})

app.get("/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Backend is running"
    });
});

app.use(errorHandler);
export default app;





