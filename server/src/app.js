import express from "express";
import cors from "cors";
import helmet from "helmet";

import teacherRoutes from "./routes/teacherRoutes.js";
import classRoutes from "./routes/classRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { AppError } from "./utils/AppError.js";

const app = express();

app.use(helmet());

app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
    }),
);
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Education Admin API is running",
    });
});

app.use("/api/teachers", teacherRoutes);
app.use("/api/classes", classRoutes);

app.use((req, res, next) => {
    next(AppError.notFound("Route not found."));
});

app.use(errorHandler);

export default app;
