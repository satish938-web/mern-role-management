import express from 'express'
import connectDB from './config/db.js'
import AuthRouter from './router/authroute.js';
import AdminRouter from './router/adminroute.js';
import cookieParser from 'cookie-parser';
const app=express();
connectDB()

// middleware
app.use(express.json())
app.use(cookieParser())
app.use("/api/user",AuthRouter)
app.use("/api/admin",AdminRouter)

app.listen(9000,()=>{
console.log(`server is runing on 9000`);
})