const Teacher = require("../models/Teacher");
const bcrypt = require("bcryptjs");

// GET all teachers
exports.getTeachers = async (req, res) => {
    const teachers = await Teacher.find().select("-password");
    res.json(teachers);
};

// CREATE teacher
exports.addTeacher = async (req, res) => {
    const { name, teacherID, email, password } = req.body;

    const hashed = await bcrypt.hash(password, 10);

    const teacher = await Teacher.create({
        name,
        teacherID,
        email,
        password: hashed
    });

    res.json(teacher);
};

// UPDATE teacher
exports.updateTeacher = async (req, res) => {
    const { id } = req.params;
    const { name, teacherID, email } = req.body;

    const updated = await Teacher.findByIdAndUpdate(id, {
        name,
        teacherID,
        email
    }, { new: true });

    res.json(updated);
};

// DELETE teacher
exports.deleteTeacher = async (req, res) => {
    await Teacher.findByIdAndDelete(req.params.id);
    res.json({ message: "Teacher removed" });
};