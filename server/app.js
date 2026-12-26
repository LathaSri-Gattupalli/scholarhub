import express from "express";
import authRoutes from "./routes/authRoutes.js";
import scholarshipRoutes from "./routes/scholarshipRoutes.js";
import bookmarkRoutes from "./routes/bookmarkRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import cors from "cors";

const app = express();

app.use(cors());
// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/scholarships", scholarshipRoutes);

app.use("/api/bookmarks", bookmarkRoutes);

app.use("/api/progress", progressRoutes);

app.use("/api/ai", aiRoutes);

app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("Scholarship Portal API Running");
});

export default app;