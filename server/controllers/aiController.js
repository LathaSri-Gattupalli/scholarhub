import User from "../models/User.js";
import Scholarship from "../models/Scholarship.js";

import { recommendScholarships } from "../services/aiService.js";

export const getRecommendations = async (
  req,
  res
) => {

  try {

    const student =
      await User.findById(req.user._id);

    const scholarships =
      await Scholarship.find();

    const recommendations =
      recommendScholarships(
        student,
        scholarships
      );

    res.status(200).json({

      success: true,

      count: recommendations.length,

      recommendations,

    });

  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }

};