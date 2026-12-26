import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  getRecommendations,
} from "../controllers/aiController.js";

const router = express.Router();

router.get(
  "/recommendations",
  protect,
  getRecommendations
);

export default router;