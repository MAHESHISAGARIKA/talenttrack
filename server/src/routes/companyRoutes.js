const express = require("express");

const {
  createOrUpdateCompanyProfile,
  getMyCompanyProfile
} = require("../controllers/companyController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/profile",
  protect,
  authorizeRoles("company"),
  createOrUpdateCompanyProfile
);

router.get(
  "/profile/me",
  protect,
  authorizeRoles("company"),
  getMyCompanyProfile
);

module.exports = router;