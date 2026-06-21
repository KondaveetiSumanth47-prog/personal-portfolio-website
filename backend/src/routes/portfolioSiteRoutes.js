import express from "express";
import { createContactMessage, getProjects } from "../controllers/portfolioSiteController.js";

const router = express.Router();

router.get("/projects", getProjects);
router.post("/contact", createContactMessage);

export default router;
