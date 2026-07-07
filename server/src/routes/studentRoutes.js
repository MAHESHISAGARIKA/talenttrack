const express = require("express");

const {
  createOrUpdateStudentProfile,
  getMyStudentProfile
} = require("../controllers/studentController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/profile",
  protect,
  authorizeRoles("student"),
  createOrUpdateStudentProfile
);

router.get(
  "/profile/me",
  protect,
  authorizeRoles("student"),
  getMyStudentProfile
);

module.exports = router;