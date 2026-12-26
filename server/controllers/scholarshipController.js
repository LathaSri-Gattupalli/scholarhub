import Scholarship from "../models/Scholarship.js";

// ============================================
// @desc    Create Scholarship
// @route   POST /api/scholarships
// @access  Private (Admin)
// ============================================

export const createScholarship = async (req, res) => {
  try {
    const {
      title,
      provider,
      description,
      country,
      course,
      degreeLevel,
      eligibility,
      scholarshipAmount,
      deadline,
      applicationLink,
    } = req.body;

    // Validate required fields
    if (
      !title ||
      !provider ||
      !description ||
      !country ||
      !course ||
      !degreeLevel ||
      !eligibility ||
      !scholarshipAmount ||
      !deadline ||
      !applicationLink
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    // Create scholarship
    const scholarship = await Scholarship.create({
      title,
      provider,
      description,
      country,
      course,
      degreeLevel,
      eligibility,
      scholarshipAmount,
      deadline,
      applicationLink,
      createdBy: req.user._id,
      isVerified: true,
    });

    res.status(201).json({
      success: true,
      message: "Scholarship created successfully.",
      scholarship,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ============================================
// @desc    Get Scholarships with Search, Filter,
//          Sorting & Pagination
// @route   GET /api/scholarships
// @access  Public
// ============================================

export const getAllScholarships = async (req, res) => {
  try {
    const {
      search,
      country,
      course,
      degreeLevel,
      minAmount,
      maxAmount,
      sort,
      page = 1,
      limit = 10,
    } = req.query;

    const query = {};

    // Search by title or provider
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { provider: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by country
    if (country) {
      query.country = country;
    }

    // Filter by course
    if (course) {
      query.course = course;
    }

    // Filter by degree
    if (degreeLevel) {
      query.degreeLevel = degreeLevel;
    }

    // Filter by scholarship amount
    if (minAmount || maxAmount) {
      query.scholarshipAmount = {};

      if (minAmount)
        query.scholarshipAmount.$gte = Number(minAmount);

      if (maxAmount)
        query.scholarshipAmount.$lte = Number(maxAmount);
    }

    // Sorting
    let sortOption = {};

    switch (sort) {
      case "amount":
        sortOption = { scholarshipAmount: -1 };
        break;

      case "deadline":
        sortOption = { deadline: 1 };
        break;

      default:
        sortOption = { createdAt: -1 };
    }

    // Pagination
    const skip = (page - 1) * limit;

    const scholarships = await Scholarship.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    const total = await Scholarship.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      scholarships,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}; 


// ============================================
// @desc    Get Scholarship By ID
// @route   GET /api/scholarships/:id
// @access  Public
// ============================================

export const getScholarshipById = async (req, res) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found.",
      });
    }

    res.status(200).json({
      success: true,
      scholarship,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ============================================
// @desc    Update Scholarship
// @route   PUT /api/scholarships/:id
// @access  Private (Admin)
// ============================================

export const updateScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Scholarship updated successfully.",
      scholarship,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ============================================
// @desc    Delete Scholarship
// @route   DELETE /api/scholarships/:id
// @access  Private (Admin)
// ============================================

export const deleteScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found.",
      });
    }

    await scholarship.deleteOne();

    res.status(200).json({
      success: true,
      message: "Scholarship deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};