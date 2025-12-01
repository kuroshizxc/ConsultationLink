const express = require("express");
const router = express.Router();

const studentAuth = require("../middleware/studentAuth");
const teacherAuth = require("../middleware/teacherAuth");
const adminAuth = require("../middleware/adminAuth");

const appointmentController = require("../controllers/appointmentController");

// STUDENT
router.post("/book", studentAuth, appointmentController.bookAppointment);
router.get("/my", studentAuth, appointmentController.getMyAppointments);

// TEACHER
router.get("/teacher", teacherAuth, appointmentController.getTeacherAppointments);
router.put("/approve/:id", teacherAuth, appointmentController.approveAppointment);
router.put("/decline/:id", teacherAuth, appointmentController.declineAppointment);

// ADMIN
router.get("/all", adminAuth, appointmentController.getAllAppointments);

module.exports = router;