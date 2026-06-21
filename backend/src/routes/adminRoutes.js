import express from "express";
import {
  createStock,
  deleteStock,
  getSummary,
  listTransactions,
  listUsers,
  updateStock,
  updateTransactionStatus,
  updateUser
} from "../controllers/adminController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, authorize("ADMIN"));

router.get("/summary", getSummary);
router.get("/users", listUsers);
router.patch("/users/:id", updateUser);
router.post("/stocks", createStock);
router.patch("/stocks/:id", updateStock);
router.delete("/stocks/:id", deleteStock);
router.get("/transactions", listTransactions);
router.patch("/transactions/:id/status", updateTransactionStatus);

export default router;
