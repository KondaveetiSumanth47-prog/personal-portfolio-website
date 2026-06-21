import cors from "cors";
import express from "express";
import portfolioSiteRoutes from "./routes/portfolioSiteRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "portfolio-api" });
});

app.use("/api", portfolioSiteRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
