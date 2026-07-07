const CompanyProfile = require("../models/CompanyProfile");

const createOrUpdateCompanyProfile = async (req, res) => {
  try {
    const {
      companyName,
      industry,
      website,
      description,
      location
    } = req.body;

    const profile = await CompanyProfile.findOneAndUpdate(
      { user: req.user._id },
      {
        user: req.user._id,
        companyName,
        industry,
        website,
        description,
        location
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    return res.status(200).json({
      success: true,
      message: "Company profile saved successfully",
      data: {
        profile
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while saving company profile",
      error: error.message
    });
  }
};

const getMyCompanyProfile = async (req, res) => {
  try {
    const profile = await CompanyProfile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Company profile not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Company profile fetched successfully",
      data: {
        profile
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching company profile",
      error: error.message
    });
  }
};

module.exports = {
  createOrUpdateCompanyProfile,
  getMyCompanyProfile
};