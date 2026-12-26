
const mongoose = require("mongoose");
const util = require("util");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000
    });

    console.log("MongoDB connected successfully!");

  } catch (error) {
    console.error("MongoDB connection failed!");
    console.error("Main error:", error.message);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.log("\nServer:", address);

        console.log(
          "Complete server error:",
          util.inspect(server.error, {
            depth: 5,
            colors: false
          })
        );
      }
    }

    process.exit(1);
  }
};

module.exports = connectDB;
