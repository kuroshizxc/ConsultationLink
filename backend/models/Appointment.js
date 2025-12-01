const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teacher",
        required: true
    },
    subjectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject",
        required: true
    },
    scheduleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Schedule",
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "approved", "declined", "completed"],
        default: "pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("Appointment", AppointmentSchema);