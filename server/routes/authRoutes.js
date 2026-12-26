
console.log("AUTH ROUTES LOADED");

const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

// Student Registration
router.post("/register", registerUser);

// Student and Admin Login
router.post("/login", loginUser);

module.exports = router;
