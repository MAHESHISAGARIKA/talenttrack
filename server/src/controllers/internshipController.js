const Internship = require("../models/Internship");
const CompanyProfile = require("../models/CompanyProfile");
const StudentProfile = require("../models/StudentProfile");

const calculateMatchDetails = (studentSkills, requiredSkills) => {
  if (!studentSkills || !requiredSkills || requiredSkills.length === 0) {
    return {
      matchScore: 0,
      matchedSkills: [],
      missingSkills: requiredSkills || []
    };
  }

  const normalizedStudentSkills = studentSkills.map((skill) =>
    skill.toLowerCase().trim()
  );

  const matchedSkills = requiredSkills.filter((skill) =>
    normalizedStudentSkills.includes(skill.toLowerCase().trim())
  );

  const missingSkills = requiredSkills.filter(
    (skill) => !normalizedStudentSkills.includes(skill.toLowerCase().trim())
  );

  const matchScore = Math.round(
    (matchedSkills.length / requiredSkills.length) * 100
  );

  return {
    matchScore,
    matchedSkills,
    missingSkills
  };
};

const buildInternshipQuery = (queryParams) => {
  const { search, skill, type, location } = queryParams;

  const query = {
    status: "open"
  };

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  if (skill) {
    const skills = skill
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    query.requiredSkills = {
      $in: skills.map((item) => new RegExp(item, "i"))
    };
  }

  if (type) {
    query.internshipType = type;
  }

  if (location) {
    query.location = { $regex: location, $options: "i" };
  }

  return query;
};

const createInternship = async (req, res) => {
  try {
    const {
      title,
      description,
      requiredSkills,
      location,
      internshipType,
      duration,
      stipend,
      deadline
    } = req.body;

    const companyProfile = await CompanyProfile.findOne({
      user: req.user._id
    });

    if (!companyProfile) {
      return res.status(404).json({
        success: false,
        message: "Please create a company profile before posting internships"
      });
    }

    const internship = await Internship.create({
      companyUser: req.user._id,
      companyProfile: companyProfile._id,
      title,
      description,
      requiredSkills,
      location,
      internshipType,
      duration,
      stipend,
      deadline
    });

    return res.status(201).json({
      success: true,
      message: "Internship created successfully",
      data: {
        internship
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while creating internship",
      error: error.message
    });
  }
};

const getAllInternships = async (req, res) => {
  try {
    const query = buildInternshipQuery(req.query);

    const internships = await Internship.find(query)
      .populate("companyProfile", "companyName industry location website status")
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

const getRecommendedInternships = async (req, res) => {
  try {
    const { minMatch } = req.query;

    const studentProfile = await StudentProfile.findOne({
      user: req.user._id
    });

    if (!studentProfile) {
      return res.status(404).json({
        success: false,
        message: "Please create your student profile to view recommendations"
      });
    }

    const query = buildInternshipQuery(req.query);

    const internships = await Internship.find(query)
      .populate("companyProfile", "companyName industry location website status")
      .sort({ createdAt: -1 });

    let internshipsWithMatch = internships.map((internship) => {
      const matchDetails = calculateMatchDetails(
        studentProfile.skills,
        internship.requiredSkills
      );

      return {
        ...internship.toObject(),
        matchScore: matchDetails.matchScore,
        matchedSkills: matchDetails.matchedSkills,
        missingSkills: matchDetails.missingSkills
      };
    });

    if (minMatch) {
      internshipsWithMatch = internshipsWithMatch.filter(
        (internship) => internship.matchScore >= Number(minMatch)
      );
    }

    internshipsWithMatch.sort((a, b) => b.matchScore - a.matchScore);

    return res.status(200).json({
      success: true,
      message: "Recommended internships fetched successfully",
      count: internshipsWithMatch.length,
      data: {
        internships: internshipsWithMatch
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching recommended internships",
      error: error.message
    });
  }
};

const getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id).populate(
      "companyProfile",
      "companyName industry location website description status"
    );

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Internship fetched successfully",
      data: {
        internship
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching internship",
      error: error.message
    });
  }
};

const getMyCompanyInternships = async (req, res) => {
  try {
    const internships = await Internship.find({
      companyUser: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Company internships fetched successfully",
      count: internships.length,
      data: {
        internships
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while fetching company internships",
      error: error.message
    });
  }
};

const updateInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    if (internship.companyUser.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this internship"
      });
    }

    const updatedInternship = await Internship.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    return res.status(200).json({
      success: true,
      message: "Internship updated successfully",
      data: {
        internship: updatedInternship
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while updating internship",
      error: error.message
    });
  }
};

const deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    if (internship.companyUser.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this internship"
      });
    }

    await internship.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Internship deleted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error while deleting internship",
      error: error.message
    });
  }
};

module.exports = {
  createInternship,
  getAllInternships,
  getRecommendedInternships,
  getInternshipById,
  getMyCompanyInternships,
  updateInternship,
  deleteInternship
};