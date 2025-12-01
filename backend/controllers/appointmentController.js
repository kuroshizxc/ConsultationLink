const Appointment = require("../models/Appointment");
const Schedule = require("../models/Schedule");

module.exports = {
    bookAppointment: async (req, res) => {
        try {
            const { scheduleId } = req.body;

            const schedule = await Schedule.findById(scheduleId);
            if (!schedule)
                return res.status(404).json({ message: "Schedule not found" });

            // Count existing approved/ pending appointments
            const count = await Appointment.countDocuments({
                scheduleId,
                status: { $in: ["pending", "approved"] }
            });

            if (count >= schedule.maxStudents)
                return res.status(400).json({ message: "Slot is full" });

            const appointment = await Appointment.create({
                studentId: req.user._id,
                teacherId: schedule.teacherId,
                subjectId: schedule.subjectId,
                scheduleId,
            });

            res.json({ message: "Appointment booked", appointment });

        } catch (error) {
            res.status(500).json({ message: "Failed to book appointment" });
        }
    },
    getMyAppointments: async (req, res) => {
        try {
            const appointments = await Appointment.find({ studentId: req.user._id })
                .populate("teacherId")
                .populate("subjectId")
                .populate("scheduleId");

            res.json(appointments);
        } catch (error) {
            res.status(500).json({ message: "Failed to load appointments" });
        }
    },
    getTeacherAppointments: async (req, res) => {
        try {
            const appointments = await Appointment.find({ teacherId: req.user._id })
                .populate("studentId")
                .populate("subjectId")
                .populate("scheduleId");

            res.json(appointments);
        } catch (error) {
            res.status(500).json({ message: "Failed to load teacher appointments" });
        }
    },
    approveAppointment: async (req, res) => {
        try {
            const updated = await Appointment.findOneAndUpdate(
                { _id: req.params.id, teacherId: req.user._id },
                { status: "approved" },
                { new: true }
            );

            if (!updated)
                return res.status(404).json({ message: "Not found or unauthorized" });

            res.json({ message: "Approved", updated });
        } catch (error) {
            res.status(500).json({ message: "Failed to approve" });
        }
    },
    declineAppointment: async (req, res) => {
        try {
            const updated = await Appointment.findOneAndUpdate(
                { _id: req.params.id, teacherId: req.user._id },
                { status: "declined" },
                { new: true }
            );

            if (!updated)
                return res.status(404).json({ message: "Not found or unauthorized" });

            res.json({ message: "Declined", updated });
        } catch (error) {
            res.status(500).json({ message: "Failed to decline" });
        }
    },
    getAllAppointments: async (req, res) => {
        try {
            const appointments = await Appointment.find()
                .populate("studentId")
                .populate("teacherId")
                .populate("subjectId")
                .populate("scheduleId");

            res.json(appointments);
        } catch (error) {
            res.status(500).json({ message: "Failed to load all appointments" });
        }
    }
};
const io = req.app.get("io");

io.emit("appointment:new", {
    student: appointment.student,
    teacher: appointment.teacher,
    date: appointment.date,
    subject: appointment.subject
});
io.emit("appointment:update", {
    id: appointment._id,
    status: "Approved"
});
io.emit("appointment:cancel", { id: appointment._id });
io.emit("teacher:online", { teacherId: teacher._id });
io.emit("teacher:offline", { teacherId: teacher._id });