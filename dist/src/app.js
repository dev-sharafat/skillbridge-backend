import { toNodeHandler } from "better-auth/node";
import cors from "cors";
import express from "express";
import { configs } from "./config/config";
import { auth } from "./lib/auth";
import { auth as authMiddleware } from "./middleware/auth";
import globalErrorHandler from "./middleware/globalErrorHandler";
import appRouter from "./route";
const app = express();
app.use(cors({
    origin: configs.app_url || "http://localhost:4000",
    credentials: true,
}));
app.get("/api/auth/me", authMiddleware(), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authenticated user fetched successfully...",
        data: req.user,
    });
});
app.all("/api/auth/*splat", toNodeHandler(auth));
app.use(express.json());
app.use(express.raw());
app.use("/api", appRouter);
app.get("/", (req, res) => {
    res.send("All data fetched");
});
app.use(globalErrorHandler);
export default app;
//# sourceMappingURL=app.js.map