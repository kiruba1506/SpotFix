const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Electrical",
        "Water & Plumbing",
        "Classroom/Lab Maintenance",
        "Internet/Wi-Fi",
        "Cleanliness & Sanitation",
        "Furniture & Infrastructure",
        "Other"
      ]
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium"
    },

    status: {
      type: String,
      enum: [
        "Submitted",
        "Under Review",
        "Assigned",
        "In Progress",
        "Resolved",
        "Rejected"
      ],
      default: "Submitted"
    },

    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    supporters: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],

    assignedDepartment: {
      type: String,
      default: ""
    },

    statusHistory: [
      {
        status: {
          type: String,
          required: true
        },
        updatedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User"
        },
        note: {
          type: String,
          default: ""
        },
        timestamp: {
          type: Date,
          default: Date.now
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

const Issue = mongoose.model("Issue", issueSchema);

module.exports = Issue;