import express from "express";

import {
  createScholarship,
  getAllScholarships,
  getScholarshipById,
  updateScholarship,
  deleteScholarship,
} from "../controllers/scholarshipController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public Routes

// Get all scholarships
router.get("/", getAllScholarships);

// Get scholarship by ID
router.get("/:id", getScholarshipById);


// Admin Routes

// Create scholarship
router.post("/", protect, adminOnly, createScholarship);

// Update scholarship
router.put("/:id", protect, adminOnly, updateScholarship);

// Delete scholarship
router.delete("/:id", protect, adminOnly, deleteScholarship);

export default router;