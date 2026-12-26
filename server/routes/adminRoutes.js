import express from "express";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

import {
  getDashboardStats,
  getAllUsers,
  changeUserRole,
  deleteUser,
  getAllScholarships,
  toggleVerifyScholarship,
  toggleFeatureScholarship,
  toggleActiveScholarship,
  deleteScholarship,
} from "../controllers/adminController.js";

const router = express.Router();

// Protect every admin route
router.use(protect);
router.use(adminOnly);

// Dashboard
router.get("/dashboard", getDashboardStats);

// Users
router.get("/users", getAllUsers);
router.put("/users/:id/role", changeUserRole);
router.delete("/users/:id", deleteUser);

// Scholarships
router.get("/scholarships", getAllScholarships);
router.put("/scholarships/:id/verify", toggleVerifyScholarship);
router.put("/scholarships/:id/feature", toggleFeatureScholarship);
router.put("/scholarships/:id/active", toggleActiveScholarship);
router.delete("/scholarships/:id", deleteScholarship);

export default router;