const mongoose = require("mongoose");

const companyProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    industry: {
      type: String,
      required: [true, "Industry is required"],
      trim: true
    },

    website: {
      type: String,
      trim: true
    },

    description: {
      type: String,
      maxlength: [1000, "Description cannot exceed 1000 characters"]
    },

    location: {
      type: String,
      trim: true
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("CompanyProfile", companyProfileSchema);