const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    companyUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    companyProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CompanyProfile",
      required: true
    },

    title: {
      type: String,
      required: [true, "Internship title is required"],
      trim: true
    },

    description: {
      type: String,
      required: [true, "Description is required"]
    },

    requiredSkills: {
      type: [String],
      default: []
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true
    },

    internshipType: {
      type: String,
      enum: ["remote", "onsite", "hybrid"],
      default: "onsite"
    },

    duration: {
      type: String,
      trim: true
    },

    stipend: {
      type: String,
      trim: true
    },

    deadline: {
      type: Date,
      required: [true, "Application deadline is required"]
    },

    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Internship", internshipSchema);