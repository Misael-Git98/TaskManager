import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from 'dotenv'

dotenv.config();

import authRoutes from "./routes/auth.routes.js";
import tasksRoutes from "./routes/tasks.routes.js";

const app = express();

app.use(cors({
    origin: process.env.FRONTED_URL,
    credentials:true,
}));
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());


app.use("/api", authRoutes);
app.use("/api", tasksRoutes);
app.use("/api/users", authRoutes);

export default app;
