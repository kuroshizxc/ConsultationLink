const User = require("../models/User");
const Teacher = require("../models/Teacher");
const Subject = require("../models/Subject");

module.exports = {
    createTeacher: async (req, res) => {
        try {
            const { email, password, name, department } = req.body;

            const existing = await User.findOne({ email });
            if (existing) return res.status(400).json({ message: "Email already exists" });

            const user = await User.create({
                email,
                password,
                role: "teacher"
            });

            const teacher = await Teacher.create({
                userId: user._id,
                name,
                department
            });

            res.json({ message: "Teacher created", teacher });
        } catch (error) {
            res.status(500).json({ message: "Failed to create teacher" });
        }
    },
    getTeachers: async (req, res) => {
        try {
            const teachers = await Teacher.find().populate("subjects");
            res.json(teachers);
        } catch (error) {
            res.status(500).json({ message: "Failed to fetch teachers" });
        }
    },
    deleteTeacher: async (req, res) => {
        try {
            const { id } = req.params;

            await Teacher.findByIdAndDelete(id);
            res.json({ message: "Teacher deleted" });
        } catch (error) {
            res.status(500).json({ message: "Failed to delete teacher" });
        }
    },
    createSubject: async (req, res) => {
        try {
            const { name, code } = req.body;

            const subject = await Subject.create({ name, code });

            res.json({ message: "Subject created", subject });
        } catch (error) {
            res.status(500).json({ message: "Failed to create subject" });
        }
    },
    getSubjects: async (req, res) => {
        try {
            const subjects = await Subject.find();
            res.json(subjects);
        } catch (error) {
            res.status(500).json({ message: "Failed to fetch subjects" });
        }
    },
    deleteSubject: async (req, res) => {
        try {
            const { id } = req.params;

            await Subject.findByIdAndDelete(id);

            res.json({ message: "Subject deleted" });
        } catch (error) {
            res.status(500).json({ message: "Failed to delete subject" });
        }
    }
};
// PART 14: Appointment History (Approved + Denied)
const Appointment = require("../models/Appointment");

exports.getAppointmentHistory = async (req, res) => {
    try {
        const data = await Appointment.find({ 
            status: { $in: ["approved", "denied"] }
        })
        .populate("student", "name")
        .populate("teacher", "name")
        .populate("subject", "name");

        const formatted = data.map(a => ({
            studentName: a.student.name,
            teacherName: a.teacher.name,
            subjectName: a.subject.name,
            date: a.date,
            time: a.time,
            status: a.status
        }));

        res.json(formatted);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Server error" });
    }
};