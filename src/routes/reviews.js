import { Router } from "express";
import { createReview, getProductStats } from "../controllers/reviewController.js";

const router = Router();

router.post("/", createReview)
router.get("/:productId/stats", getProductStats)

export default router