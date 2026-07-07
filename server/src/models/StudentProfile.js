const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    university: {
      type: String,
      required: [true, "University is required"],
      trim: true
    },

    degree: {
      type: String,
      required: [true, "Degree is required"],
      trim: true
    },

    graduationYear: {
      type: Number
    },

    skills: {
      type: [String],
      default: []
    },

    githubUrl: {
      type: String,
      trim: true
    },

    linkedinUrl: {
      type: String,
      trim: true
    },

    portfolioUrl: {
      type: String,
      trim: true
    },

    cvUrl: {
      type: String,
      trim: true
    },

    bio: {
      type: String,
      maxlength: [500, "Bio cannot exceed 500 characters"]
    },

    location: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("StudentProfile", studentProfileSchema);