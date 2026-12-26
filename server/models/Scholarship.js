import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    provider: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      required: true,
      trim: true,
    },

    course: {
      type: String,
      required: true,
      trim: true,
    },

    degreeLevel: {
      type: String,
      enum: ["Undergraduate", "Postgraduate", "Masters", "PhD"],
      required: true,
    },

    eligibility: {
  minCGPA: {
    type: Number,
    default: 0,
  },

  countries: [
    {
      type: String,
    },
  ],

  courses: [
    {
      type: String,
    },
  ],

  degreeLevels: [
    {
      type: String,
    },
  ],

  additionalRequirements: {
    type: String,
    default: "",
  },
},

    scholarshipAmount: {
      type: Number,
      required: true,
    },

    deadline: {
      type: Date,
      required: true,
    },

    applicationLink: {
      type: String,
      required: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    source: {
  type: String,
  default: "Admin",
},

sourceType: {
  type: String,
  enum: ["Government", "Private", "University"],
  default: "Government",
},

sourceUrl: {
  type: String,
  default: "",
},

lastSyncedAt: {
  type: Date,
  default: Date.now,
},

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Scholarship = mongoose.model("Scholarship", scholarshipSchema);

export default Scholarship;