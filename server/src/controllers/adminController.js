const User = require("../models/User");
const CompanyProfile = require("../models/CompanyProfile");
const Internship = require("../models/Internship");
const Application = require("../models/Application");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      count: users.length,
      data: {
        users
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching users",
      error: error.message
    });
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const { accountStatus } = req.body;

    if (!["active", "blocked"].includes(accountStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account status"
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin accounts cannot be blocked from this panel"
      });
    }

    user.accountStatus = accountStatus;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "User status updated successfully",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          accountStatus: user.accountStatus
        }
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while updating user status",
      error: error.message
    });
  }
};

const getAllCompanies = async (req, res) => {
  try {
    const companies = await CompanyProfile.find()
      .populate("user", "name email accountStatus")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Companies fetched successfully",
      count: companies.length,
      data: {
        companies
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching companies",
      error: error.message
    });
  }
};

const updateCompanyStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid company status"
      });
    }

    const company = await CompanyProfile.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company profile not found"
      });
    }

    company.status = status;
    await company.save();

    return res.status(200).json({
      success: true,
      message: "Company status updated successfully",
      data: {
        company
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while updating company status",
      error: error.message
    });
  }
};

const getAllInternshipsAdmin = async (req, res) => {
  try {
    const internships = await Internship.find()
      .populate("companyProfile", "companyName industry location status")
      .populate("companyUser", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Internships fetched successfully",
      count: internships.length,
      data: {
        internships
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching internships",
      error: error.message
    });
  }
};

const updateInternshipStatusAdmin = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["open", "closed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid internship status"
      });
    }

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    internship.status = status;
    await internship.save();

    return res.status(200).json({
      success: true,
      message: "Internship status updated successfully",
      data: {
        internship
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while updating internship status",
      error: error.message
    });
  }
};

const getAllApplicationsAdmin = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("studentUser", "name email accountStatus")
      .populate("studentProfile", "university degree skills cvUrl")
      .populate("internship", "title location internshipType status")
      .populate("companyUser", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Applications fetched successfully",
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

module.exports = {
  getAllUsers,
  updateUserStatus,
  getAllCompanies,
  updateCompanyStatus,
  getAllInternshipsAdmin,
  updateInternshipStatusAdmin,
  getAllApplicationsAdmin
};