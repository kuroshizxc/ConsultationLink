const mongoose = require("mongoose");
require("dotenv").config({ path: "./.env" });

const connectDB = require("./config/db");
connectDB();

// Models
const User = require("./models/User");
const Teacher = require("./models/Teacher");
const Subject = require("./models/Subject");

const seed = async () => {
  try {
    // Clear collections
    await User.deleteMany();
    await Teacher.deleteMany();
    await Subject.deleteMany();

    // Seed admin user
    const admin = await User.create({
      name: "Admin",
      role: "admin",
      email: "admin@test.com",
      password: "password123"
    });

    // Seed teacher
    const teacher = new Teacher({
      name: "Mr. Smith",
      email: "smith@school.com",
      subject: "Mathematics"
    });
    await teacher.save();

    console.log("✅ Seed complete!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();