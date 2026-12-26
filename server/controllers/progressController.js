import Progress from "../models/Progress.js";
import Scholarship from "../models/Scholarship.js";


// ==============================================
// Start Tracking a Scholarship
// POST /api/progress
// ==============================================

export const startTracking = async (req, res) => {
  try {
    const { scholarshipId } = req.body;

    const scholarship = await Scholarship.findById(scholarshipId);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found.",
      });
    }

    const existing = await Progress.findOne({
      student: req.user._id,
      scholarship: scholarshipId,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Already tracking this scholarship.",
      });
    }

    const progress = await Progress.create({
      student: req.user._id,
      scholarship: scholarshipId,
    });

    res.status(201).json({
      success: true,
      message: "Progress tracking started.",
      progress,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};


// ==============================================
// Get My Progress
// GET /api/progress
// ==============================================

export const getMyProgress = async (req, res) => {

  try {

    const progress = await Progress.find({
      student: req.user._id,
    })
      .populate("scholarship");

    res.status(200).json({
      success: true,
      count: progress.length,
      progress,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};


// ==============================================
// Update Progress
// PUT /api/progress/:id
// ==============================================

export const updateProgress = async (req, res) => {

  try {

    const { status, notes } = req.body;

    const progress = await Progress.findOne({
      _id: req.params.id,
      student: req.user._id,
    });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: "Progress not found.",
      });
    }

    if (status) {
      progress.status = status;
    }

    if (notes !== undefined) {
      progress.notes = notes;
    }

    progress.lastUpdated = Date.now();

    await progress.save();

    res.status(200).json({
      success: true,
      message: "Progress updated successfully.",
      progress,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};


// ==============================================
// Delete Progress
// DELETE /api/progress/:id
// ==============================================

export const deleteProgress = async (req, res) => {

  try {

    const progress = await Progress.findOne({
      _id: req.params.id,
      student: req.user._id,
    });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: "Progress not found.",
      });
    }

    await progress.deleteOne();

    res.status(200).json({
      success: true,
      message: "Progress removed successfully.",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};