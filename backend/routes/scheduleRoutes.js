const express = require("express");
const router = express.Router();

const teacherAuth = require("../middleware/teacherAuth");
const scheduleController = require("../controllers/scheduleController");

// TEACHER ONLY
router.post("/", teacherAuth, scheduleController.createSchedule);
router.get("/teacher", teacherAuth, scheduleController.getTeacherSchedules);
router.delete("/:id", teacherAuth, scheduleController.deleteSchedule);

// PUBLIC (Students)
router.get("/", scheduleController.getAllSchedules);

module.exports = router;