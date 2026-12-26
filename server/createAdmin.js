
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

require("dotenv").config();

const User = require("./models/User");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = (question) =>
  new Promise((resolve) => rl.question(question, resolve));

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("\n--- SpotFix Admin Account Setup ---\n");

    const name = (await ask("Enter admin name: ")).trim();
    const email = (await ask("Enter admin email: ")).trim().toLowerCase();
    const password = await ask("Enter admin password: ");

    if (!name || !email || password.length < 8) {
      throw new Error("Enter all details. Password must have at least 8 characters.");
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("An account with this email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin"
    });

    console.log("\nAdministrator account created successfully!");
    console.log("Name:", admin.name);
    console.log("Email:", admin.email);
    console.log("Role:", admin.role);

  } catch (error) {
    console.error("\nAdmin setup failed:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

createAdmin();
