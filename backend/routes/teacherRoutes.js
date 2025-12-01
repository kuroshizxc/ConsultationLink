const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/adminAuth");
const teacherController = require("../controllers/teacherController");

router.get("/", adminAuth, teacherController.getTeachers);
router.post("/", adminAuth, teacherController.addTeacher);
router.put("/:id", adminAuth, teacherController.updateTeacher);
router.delete("/:id", adminAuth, teacherController.deleteTeacher);

module.exports = router;