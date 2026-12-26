import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public

export const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      country,
      state,
      university,
      course,
      degreeLevel,
      cgpa,
      category,
      annualIncome,
      gender,
    } = req.body;

    // 1. Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required.",
      });
    }

    // 2. Check if email already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email.",
      });
    }

    // 3. Hash password
   const salt = await bcrypt.genSalt(10);
   
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      country,
      state,
      university,
      course,
      degreeLevel,
      cgpa,
      category,
      annualIncome,
      gender,
    });

    // 5. Generate JWT
    const token = generateToken(user._id);

    // 6. Send response
    res.status(201).json({
      success: true,
      message: "Registration successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        country: user.country,
        course: user.course,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    // 1. Get email and password from request
    const { email, password } = req.body;

    // 2. Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // 3. Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 4. Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 5. Generate JWT
    const token = generateToken(user._id);

    // 6. Send response
    res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        country: user.country,
        state: user.state,
        university: user.university,
        course: user.course,
        degreeLevel: user.degreeLevel,
        cgpa: user.cgpa,
        category: user.category,
        annualIncome: user.annualIncome,
        gender: user.gender,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

export const updateProfile = async (req, res) => {
  try {
    const {
      name,
      country,
      state,
      university,
      course,
      degreeLevel,
      cgpa,
      category,
      annualIncome,
      gender,
    } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Update profile fields
    user.name = name ?? user.name;
    user.country = country ?? user.country;
    user.state = state ?? user.state;
    user.university = university ?? user.university;
    user.course = course ?? user.course;
    user.degreeLevel = degreeLevel ?? user.degreeLevel;
    user.cgpa = cgpa ?? user.cgpa;
    user.category = category ?? user.category;
    user.annualIncome = annualIncome ?? user.annualIncome;
    user.gender = gender ?? user.gender;

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        country: updatedUser.country,
        state: updatedUser.state,
        university: updatedUser.university,
        course: updatedUser.course,
        degreeLevel: updatedUser.degreeLevel,
        cgpa: updatedUser.cgpa,
        category: updatedUser.category,
        annualIncome: updatedUser.annualIncome,
        gender: updatedUser.gender,
      },
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update profile.",
    });
  }
};