const User = require("../models/User");
const StudentProfile = require("../models/StudentProfile");
const CompanyProfile = require("../models/CompanyProfile");
const Internship = require("../models/Internship");
const Application = require("../models/Application");

const getStatusCounts = async (matchQuery) => {
  const result = await Application.aggregate([
    { $match: matchQuery },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 }
      }
    }
  ]);

  const counts = {
    applied: 0,
    shortlisted: 0,
    interview: 0,
    selected: 0,
    rejected: 0
  };

  result.forEach((item) => {
    counts[item._id] = item.count;
  });

  return counts;
};

// @desc Student dashboard summary
// @route GET /api/dashboard/student
// @access Student
const getStudentDashboard = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });

    const totalApplications = await Application.countDocuments({
      studentUser: req.user._id
    });

    const statusCounts = await getStatusCounts({
      studentUser: req.user._id
    });

    const recentApplications = await Application.find({
      studentUser: req.user._id
    })
      .populate("internship", "title location internshipType deadline")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      message: "Student dashboard fetched successfully",
      data: {
        profileCompleted: !!profile,
        totalApplications,
        statusCounts,
        recentApplications
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching student dashboard",
      error: error.message
    });
  }
};

// @desc Company dashboard summary
// @route GET /api/dashboard/company
// @access Company
const getCompanyDashboard = async (req, res) => {
  try {
    const companyProfile = await CompanyProfile.findOne({
      user: req.user._id
    });

    const totalInternships = await Internship.countDocuments({
      companyUser: req.user._id
    });

    const openInternships = await Internship.countDocuments({
      companyUser: req.user._id,
      status: "open"
    });

    const closedInternships = await Internship.countDocuments({
      companyUser: req.user._id,
      status: "closed"
    });

    const totalApplications = await Application.countDocuments({
      companyUser: req.user._id
    });

    const statusCounts = await getStatusCounts({
      companyUser: req.user._id
    });

    const recentApplications = await Application.find({
      companyUser: req.user._id
    })
      .populate("studentUser", "name email")
      .populate("internship", "title location")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      message: "Company dashboard fetched successfully",
      data: {
        profileCompleted: !!companyProfile,
        companyStatus: companyProfile?.status || "not-created",
        totalInternships,
        openInternships,
        closedInternships,
        totalApplications,
        statusCounts,
        recentApplications
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching company dashboard",
      error: error.message
    });
  }
};

// @desc Admin dashboard summary
// @route GET /api/dashboard/admin
// @access Admin
const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalCompanies = await User.countDocuments({ role: "company" });
    const totalAdmins = await User.countDocuments({ role: "admin" });

    const totalCompanyProfiles = await CompanyProfile.countDocuments();
    const pendingCompanies = await CompanyProfile.countDocuments({
      status: "pending"
    });
    const approvedCompanies = await CompanyProfile.countDocuments({
      status: "approved"
    });
    const rejectedCompanies = await CompanyProfile.countDocuments({
      status: "rejected"
    });

    const totalInternships = await Internship.countDocuments();
    const openInternships = await Internship.countDocuments({ status: "open" });
    const closedInternships = await Internship.countDocuments({
      status: "closed"
    });

    const totalApplications = await Application.countDocuments();

    const recentApplications = await Application.find()
      .populate("studentUser", "name email")
      .populate("internship", "title")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      message: "Admin dashboard fetched successfully",
      data: {
        users: {
          totalUsers,
          totalStudents,
          totalCompanies,
          totalAdmins
        },
        companies: {
          totalCompanyProfiles,
          pendingCompanies,
          approvedCompanies,
          rejectedCompanies
        },
        internships: {
          totalInternships,
          openInternships,
          closedInternships
        },
        applications: {
          totalApplications,
          recentApplications
        }
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching admin dashboard",
      error: error.message
    });
  }
};

module.exports = {
  getStudentDashboard,
  getCompanyDashboard,
  getAdminDashboard
};