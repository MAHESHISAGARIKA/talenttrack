const StudentProfile = require("../models/StudentProfile");

const createOrUpdateStudentProfile = async (req, res) => {
  try {
    const {
      university,
      degree,
      graduationYear,
      skills,
      githubUrl,
      linkedinUrl,
      portfolioUrl,
      cvUrl,
      bio,
      location
    } = req.body;

    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      {
        user: req.user._id,
        university,
        degree,
        graduationYear,
        skills,
        githubUrl,
        linkedinUrl,
        portfolioUrl,
        cvUrl,
        bio,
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
      message: "Student profile saved successfully",
      data: {
        profile
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while saving student profile",
      error: error.message
    });
  }
};

const getMyStudentProfile = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student profile fetched successfully",
      data: {
        profile
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching student profile",
      error: error.message
    });
  }
};

module.exports = {
  createOrUpdateStudentProfile,
  getMyStudentProfile
};