const Application = require("../models/Application");
const Internship = require("../models/Internship");
const StudentProfile = require("../models/StudentProfile");

const calculateMatchScore = (studentSkills, requiredSkills) => {
  if (!studentSkills || !requiredSkills || requiredSkills.length === 0) {
    return 0;
  }

  const studentSkillSet = studentSkills.map((skill) => skill.toLowerCase());
  const requiredSkillSet = requiredSkills.map((skill) => skill.toLowerCase());

  const matchedSkills = requiredSkillSet.filter((skill) =>
    studentSkillSet.includes(skill)
  );

  return Math.round((matchedSkills.length / requiredSkillSet.length) * 100);
};

const applyForInternship = async (req, res) => {
  try {
    const { coverLetter, cvUrl } = req.body;
    const { internshipId } = req.params;

    const studentProfile = await StudentProfile.findOne({
      user: req.user._id
    });

    if (!studentProfile) {
      return res.status(404).json({
        success: false,
        message: "Please create a student profile before applying"
      });
    }

    const internship = await Internship.findById(internshipId);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    if (internship.status !== "open") {
      return res.status(400).json({
        success: false,
        message: "This internship is closed"
      });
    }

    const existingApplication = await Application.findOne({
      studentUser: req.user._id,
      internship: internshipId
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this internship"
      });
    }

    const matchScore = calculateMatchScore(
      studentProfile.skills,
      internship.requiredSkills
    );

    const application = await Application.create({
      studentUser: req.user._id,
      studentProfile: studentProfile._id,
      internship: internship._id,
      companyUser: internship.companyUser,
      coverLetter,
      cvUrl: cvUrl || studentProfile.cvUrl,
      matchScore
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: {
        application
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while applying for internship",
      error: error.message
    });
  }
};

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      studentUser: req.user._id
    })
      .populate("internship", "title location internshipType deadline status")
      .populate("companyUser", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "My applications fetched successfully",
      count: applications.length,
      data: {
        applications
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching applications",
      error: error.message
    });
  }
};

const getApplicationsForInternship = async (req, res) => {
  try {
    const { internshipId } = req.params;

    const internship = await Internship.findById(internshipId);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    if (internship.companyUser.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view applications for this internship"
      });
    }

    const applications = await Application.find({
      internship: internshipId
    })
      .populate("studentUser", "name email")
      .populate("studentProfile", "university degree skills githubUrl linkedinUrl cvUrl")
      .sort({ matchScore: -1 });

    return res.status(200).json({
      success: true,
      message: "Internship applications fetched successfully",
      count: applications.length,
      data: {
        applications
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching internship applications",
      error: error.message
    });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "applied",
      "shortlisted",
      "interview",
      "selected",
      "rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status"
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    if (
      application.companyUser.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this application"
      });
    }

    application.status = status;
    await application.save();

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      data: {
        application
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while updating application status",
      error: error.message
    });
  }
};

module.exports = {
  applyForInternship,
  getMyApplications,
  getApplicationsForInternship,
  updateApplicationStatus
};