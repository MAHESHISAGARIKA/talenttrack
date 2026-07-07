const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    studentUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    studentProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentProfile",
      required: true
    },

    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true
    },

    companyUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    coverLetter: {
      type: String,
      maxlength: [1000, "Cover letter cannot exceed 1000 characters"]
    },

    cvUrl: {
      type: String,
      trim: true
    },

    status: {
      type: String,
      enum: ["applied", "shortlisted", "interview", "selected", "rejected"],
      default: "applied"
    },

    matchScore: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

applicationSchema.index(
  { studentUser: 1, internship: 1 },
  { unique: true }
);

module.exports = mongoose.model("Application", applicationSchema);