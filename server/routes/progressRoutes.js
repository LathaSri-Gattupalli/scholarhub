import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  startTracking,
  getMyProgress,
  updateProgress,
  deleteProgress,
} from "../controllers/progressController.js";

const router = express.Router();

// Start Tracking
router.post("/", protect, startTracking);

// View Progress
router.get("/", protect, getMyProgress);

// Update Progress
router.put("/:id", protect, updateProgress);

// Delete Progress
router.delete("/:id", protect, deleteProgress);

export default router;