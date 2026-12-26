
const express = require("express");
const router = express.Router();

const {
  createIssue,
  getAllIssues,
  getMyIssues,
  updateIssueStatus,
  assignDepartment
} = require("../controllers/issueController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Student: Report an issue
router.post("/", protect, createIssue);

// Student: View own reports
router.get("/my-reports", protect, getMyIssues);

// Admin: View all issues
router.get("/", protect, adminOnly, getAllIssues);

// Admin: Update issue status
router.patch("/:id/status", protect, adminOnly, updateIssueStatus);

// Admin: Assign department
router.patch("/:id/department", protect, adminOnly, assignDepartment);

module.exports = router;
