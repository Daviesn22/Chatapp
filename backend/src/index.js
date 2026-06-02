import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from "cors";
import authRoutes from './route/auth_routes.js';
import cookieParser from "cookie-parser";
import messageRoutes from './route/message_routes.js';


dotenv.config();

const app = express();


app.use(express.json());
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173"
]

app.use(cors({
    origin: function(origin, callback){
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },

    credentials: true,
}));


app.use("/api/auth", authRoutes)
app.use("/api/messages", messageRoutes)

app.get("/", (req, res)=>{
    res.send("API is running...");
});


mongoose.connect(process.env.MONGODB_URI)
.then(()=> { console.log('connected to mongoDB')})
.catch((err)=> { console.log('error connecting to mongoDB', err)});





// app.use("/api/v1/users", userRouter)
// app.use("/api/v1/posts", postRouter)

const port = process.env.PORT || 5000;

app.listen(port, ()=>{
 console.log(`server running on http://localhost:${port}`);
});

export default app;
