import express from "express";
import { getStock, listStocks, refreshMarketData } from "../controllers/stockController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, listStocks);
router.get("/:symbol", protect, getStock);
router.post("/market/refresh", protect, authorize("ADMIN"), refreshMarketData);

export default router;
