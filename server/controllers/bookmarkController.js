import Bookmark from "../models/Bookmark.js";
import Scholarship from "../models/Scholarship.js";

export const addBookmark = async (req, res) => {
  try {
    const { scholarshipId } = req.body;

    // Check scholarship exists
    const scholarship = await Scholarship.findById(scholarshipId);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found.",
      });
    }

    // Prevent duplicate bookmark
    const existingBookmark = await Bookmark.findOne({
      user: req.user._id,
      scholarship: scholarshipId,
    });

    if (existingBookmark) {
      return res.status(400).json({
        success: false,
        message: "Scholarship already bookmarked.",
      });
    }

    const bookmark = await Bookmark.create({
      user: req.user._id,
      scholarship: scholarshipId,
    });

    res.status(201).json({
      success: true,
      message: "Scholarship bookmarked successfully.",
      bookmark,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getBookmarks = async (req, res) => {
  try {

    const bookmarks = await Bookmark.find({
      user: req.user._id,
    }).populate("scholarship");

    res.status(200).json({
      success: true,
      count: bookmarks.length,
      bookmarks,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

export const removeBookmark = async (req, res) => {
  try {

    const bookmark = await Bookmark.findOne({
      user: req.user._id,
      scholarship: req.params.scholarshipId,
    });

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: "Bookmark not found.",
      });
    }

    await bookmark.deleteOne();

    res.status(200).json({
      success: true,
      message: "Bookmark removed successfully.",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

