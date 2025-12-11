const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerStudent = async (req, res) => {
  try {
    const { studentId, name, password } = req.body;

    const exists = await Student.findOne({ studentId });
    if (exists) return res.json({ success: false, message: "Student already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const student = await Student.create({
      studentId,
      name,
      password: hashed
    });

    return res.json({ success: true, message: "Registered successfully" });

  } catch (err) {
    return res.json({ success: false, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { role, studentId, password } = req.body;

    if (role === "student") {

      const student = await Student.findOne({ studentId });
      if (!student) return res.json({ success: false, message: "Student not found" });

      const match = await bcrypt.compare(password, student.password);
      if (!match) return res.json({ success: false, message: "Incorrect password" });

      const token = jwt.sign(
        { id: student._id, role: "student" },
        "SECRET123",
        { expiresIn: "7d" }
      );

      return res.json({
        success: true,
        token,
        user: student
      });
    }

    res.json({ success: false, message: "Invalid role" });

  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};