import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  addBookmark,
  getBookmarks,
  removeBookmark,
} from "../controllers/bookmarkController.js";

const router = express.Router();

// Student must be logged in
router.post("/", protect, addBookmark);

router.get("/", protect, getBookmarks);

router.delete("/:scholarshipId", protect, removeBookmark);

export default router;