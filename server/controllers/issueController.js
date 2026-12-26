
const Issue = require("../models/Issue");
require("../models/User");

// Create a new campus issue
const createIssue = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      severity
    } = req.body;

    if (!title || !description || !category || !location) {
      return res.status(400).json({
        message: "Please fill in all required fields"
      });
    }

    const issue = await Issue.create({
      title: title.trim(),
      description: description.trim(),
      category,
      location: location.trim(),
      severity: severity || "Medium",
      reportedBy: req.user.id,
      status: "Submitted",
      statusHistory: [{
        status: "Submitted",
        updatedBy: req.user.id,
        note: "Issue reported"
      }]
    });

    return res.status(201).json({
      message: "Issue reported successfully!",
      issue
    });

  } catch (error) {
    console.error("Create issue error:", error.message);
    return res.status(500).json({
      message: "Server error while reporting issue"
    });
  }
};

// Get all issues (Admin)
const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      .populate("reportedBy", "name email department")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: issues.length,
      issues
    });

  } catch (error) {
    console.error("Get issues error:", error.message);
    return res.status(500).json({
      message: "Server error while fetching issues"
    });
  }
};

// Get student's own reports
const getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({
      reportedBy: req.user.id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: issues.length,
      issues
    });

  } catch (error) {
    console.error("Get my issues error:", error.message);
    return res.status(500).json({
      message: "Server error while fetching your reports"
    });
  }
};

// Admin: Update issue status
const updateIssueStatus = async (req, res) => {
  try {
    const { status, note } = req.body;

    const allowedStatuses = [
      "Submitted",
      "Under Review",
      "Assigned",
      "In Progress",
      "Resolved",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid issue status"
      });
    }

    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found"
      });
    }

    issue.status = status;

    issue.statusHistory.push({
      status,
      updatedBy: req.user.id,
      note: note || `Status updated to ${status}`
    });

    await issue.save();

    return res.status(200).json({
      message: "Issue status updated successfully!",
      issue
    });

  } catch (error) {
    console.error("Update status error:", error.message);
    return res.status(500).json({
      message: "Server error while updating issue status"
    });
  }
};

// Admin: Assign department
const assignDepartment = async (req, res) => {
  try {
    const { department } = req.body;

    if (!department || typeof department !== "string" || !department.trim()) {
      return res.status(400).json({
        message: "Please select a department"
      });
    }

    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        message: "Issue not found"
      });
    }

    issue.assignedDepartment = department.trim();

    await issue.save();

    return res.status(200).json({
      message: "Department assigned successfully!",
      issue
    });

  } catch (error) {
    console.error("Department assignment error:", error.message);
    return res.status(500).json({
      message: "Unable to assign department"
    });
  }
};

module.exports = {
  createIssue,
  getAllIssues,
  getMyIssues,
  updateIssueStatus,
  assignDepartment
};
