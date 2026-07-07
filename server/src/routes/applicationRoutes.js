const express = require("express");

const {
  applyForInternship,
  getMyApplications,
  getApplicationsForInternship,
  updateApplicationStatus
} = require("../controllers/applicationController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/:internshipId/apply",
  protect,
  authorizeRoles("student"),
  applyForInternship
);

router.get(
  "/my",
  protect,
  authorizeRoles("student"),
  getMyApplications
);

router.get(
  "/internship/:internshipId",
  protect,
  authorizeRoles("company"),
  getApplicationsForInternship
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("company", "admin"),
  updateApplicationStatus
);

module.exports = router;