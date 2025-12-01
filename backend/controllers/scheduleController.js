const Schedule = require("../models/Schedule");

module.exports = {
    createSchedule: async (req, res) => {
        try {
            const { subjectId, date, startTime, endTime, maxStudents } = req.body;

            const schedule = await Schedule.create({
                teacherId: req.user._id,
                subjectId,
                date,
                startTime,
                endTime,
                maxStudents
            });

            res.json({ message: "Schedule created", schedule });
        } catch (error) {
            res.status(500).json({ message: "Failed to create schedule" });
        }
    },
    getTeacherSchedules: async (req, res) => {
        try {
            const schedules = await Schedule.find({ teacherId: req.user._id })
                .populate("subjectId");
            res.json(schedules);
        } catch (error) {
            res.status(500).json({ message: "Error loading schedules" });
        }
    },
    getAllSchedules: async (req, res) => {
        try {
            const schedules = await Schedule.find()
                .populate("teacherId")
                .populate("subjectId");
            res.json(schedules);
        } catch (error) {
            res.status(500).json({ message: "Error fetching schedules" });
        }
    },
    deleteSchedule: async (req, res) => {
        try {
            const schedule = await Schedule.findOne({
                _id: req.params.id,
                teacherId: req.user._id
            });

            if (!schedule)
                return res.status(404).json({ message: "Schedule not found or unauthorized" });

            await Schedule.findByIdAndDelete(req.params.id);
            res.json({ message: "Schedule deleted" });

        } catch (error) {
            res.status(500).json({ message: "Failed to delete schedule" });
        }
    }
};