const express = require("express");

const {
  createInternship,
  getAllInternships,
  getRecommendedInternships,
  getInternshipById,
  getMyCompanyInternships,
  updateInternship,
  deleteInternship
} = require("../controllers/internshipController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllInternships);

router.get(
  "/recommended",
  protect,
  authorizeRoles("student"),
  getRecommendedInternships
);

router.get(
  "/company/my",
  protect,
  authorizeRoles("company"),
  getMyCompanyInternships
);

router.get("/:id", getInternshipById);

router.post(
  "/",
  protect,
  authorizeRoles("company"),
  createInternship
);

router.put(
  "/:id",
  protect,
  authorizeRoles("company"),
  updateInternship
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("company"),
  deleteInternship
);

module.exports = router;