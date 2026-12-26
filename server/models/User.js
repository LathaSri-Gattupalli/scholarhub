import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
    },

    // Role (Student/Admin)
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student",
    },

    // Student Profile (Used for AI Recommendations)
    country: {
      type: String,
      default: "India",
    },

    state: {
      type: String,
      trim: true,
    },

    university: {
      type: String,
      trim: true,
    },

    course: {
      type: String,
      trim: true,
    },

    degreeLevel: {
      type: String,
      enum: [
        "Diploma",
        "Undergraduate",
        "Postgraduate",
        "PhD",
      ],
    },

    cgpa: {
      type: Number,
      min: 0,
      max: 10,
    },

    category: {
      type: String,
      enum: ["General", "OBC", "SC", "ST", "EWS", "Other"],
      default: "General",
    },

    annualIncome: {
      type: Number,
      default: 0,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    // Saved Scholarships
    bookmarks: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Scholarship",
      },
    ],

    // Notification Preference
    emailNotifications: {
      type: Boolean,
      default: true,
    },

    profileCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;