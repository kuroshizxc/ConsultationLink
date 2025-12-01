router.put("/appointments/update/:id", adminAuth, (req, res) => {
    const { status } = req.body;
    const q = "UPDATE appointments SET status = ? WHERE id = ?";
    db.query(q, [status, req.params.id], (err) => {
        if (err) return res.json(err);
        res.json({ message: "Status updated" });
    });
});
router.put("/appointments/update/:id", adminAuth, (req, res) => {
    const { status } = req.body;
    const q = "UPDATE appointments SET status = ? WHERE id = ?";
    db.query(q, [status, req.params.id], (err) => {
        if (err) return res.json(err);
        res.json({ message: "Status updated" });
    });
});
const express = require("express");
const router = express.Router();
const adminAuth = require("../middleware/adminAuth");
const adminController = require("../controllers/adminController");

// PART 14: History Route
router.get("/appointment/history", adminAuth, adminController.getAppointmentHistory);

module.exports = router;