const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/adminAuth");
const subjectController = require("../controllers/subjectController");

router.get("/", adminAuth, subjectController.getSubjects);
router.post("/", adminAuth, subjectController.addSubject);
router.put("/:id", adminAuth, subjectController.updateSubject);
router.delete("/:id", adminAuth, subjectController.deleteSubject);

module.exports = router;