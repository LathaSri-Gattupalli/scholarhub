import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    scholarship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scholarship",
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Saved",
        "Preparing Documents",
        "Applied",
        "Waiting for Result",
        "Selected",
        "Rejected",
      ],
      default: "Saved",
    },

    notes: {
      type: String,
      default: "",
      trim: true,
    },

    lastUpdated: {
      type: Date,
      default: Date.now,
    },

    sevenDayReminderSent: {
      type: Boolean,
      default: false,
    },

    oneDayReminderSent: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// One progress record per student per scholarship
progressSchema.index(
  { student: 1, scholarship: 1 },
  { unique: true }
);

const Progress = mongoose.model("Progress", progressSchema);

export default Progress;