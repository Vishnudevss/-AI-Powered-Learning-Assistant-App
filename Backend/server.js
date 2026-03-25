 import dotenv from "dotenv";
dotenv.config()

import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import errorHandler from "./middleware/errorHandler.js";
import connectDb from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import documentRoutes from "./routes/documentRoutes.js"
import flashcardRoutes from "./routes/flashcardRoutes.js"
import aiRoutes from "./routes/aiRoutes.js"
import quizRoutes from "./routes/quizRoutes.js"
import progressRoutes from "./routes/progressRoutes.js"



//Es6 dirname alternative
const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);

const app=express()


//connection
connectDb()

//middleware for cors
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders:["content-Type","Authorization"],
  //credentials: true
}))


app.use(express.json());
app.use(express.urlencoded({extended:true}))

//static folder for update
app.use("/uploads",express.static(path.join(__dirname,"uploads")));

//routes


app.use("/api/auth",authRoutes)
app.use("/api/documents",documentRoutes)
app.use("/api/flashcards",flashcardRoutes)
app.use("/api/ai",aiRoutes)
app.use("/api/quizzes",quizRoutes)
app.use("/api/progress",progressRoutes)


//404 handler
app.use((req,res)=>{
   res.status(404).json({
    success:false,
    error:"Route not found",
    statusCode:404
   });
});

app.use(errorHandler);

//start server
const PORT=process.env.PORT||8005;
app.listen(PORT,()=>{console.log("server started")});

process.on("unhandledRejection",(err)=>{
    console.error(`Error ${err.message}`);
    process.exit(1)
})