const express = require("express");

const uploadCV = require("../middleware/uploadMiddleware");

const {
  uploadCVFile
} = require("../controllers/uploadController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/cv",
  protect,
  authorizeRoles("student"),
  uploadCV.single("cv"),
  uploadCVFile
);

module.exports = router;