const express = require("express");

const {
  getStudentDashboard,
  getCompanyDashboard,
  getAdminDashboard
} = require("../controllers/dashboardController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/student",
  protect,
  authorizeRoles("student"),
  getStudentDashboard
);

router.get(
  "/company",
  protect,
  authorizeRoles("company"),
  getCompanyDashboard
);

router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  getAdminDashboard
);

module.exports = router;