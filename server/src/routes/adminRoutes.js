const express = require("express");

const {
  getAllUsers,
  updateUserStatus,
  getAllCompanies,
  updateCompanyStatus,
  getAllInternshipsAdmin,
  updateInternshipStatusAdmin,
  getAllApplicationsAdmin
} = require("../controllers/adminController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

router.patch(
  "/users/:id/status",
  protect,
  authorizeRoles("admin"),
  updateUserStatus
);

router.get(
  "/companies",
  protect,
  authorizeRoles("admin"),
  getAllCompanies
);

router.patch(
  "/companies/:id/status",
  protect,
  authorizeRoles("admin"),
  updateCompanyStatus
);

router.get(
  "/internships",
  protect,
  authorizeRoles("admin"),
  getAllInternshipsAdmin
);

router.patch(
  "/internships/:id/status",
  protect,
  authorizeRoles("admin"),
  updateInternshipStatusAdmin
);

router.get(
  "/applications",
  protect,
  authorizeRoles("admin"),
  getAllApplicationsAdmin
);

module.exports = router;