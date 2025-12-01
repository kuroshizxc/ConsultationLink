const Subject = require("../models/Subject");

// GET all
exports.getSubjects = async (req, res) => {
    const subjects = await Subject.find().populate("teacher", "name");
    res.json(subjects);
};

// CREATE
exports.addSubject = async (req, res) => {
    const { name, teacher } = req.body;

    const subject = await Subject.create({ name, teacher });
    res.json(subject);
};

// UPDATE
exports.updateSubject = async (req, res) => {
    const { id } = req.params;
    const { name, teacher } = req.body;

    const updated = await Subject.findByIdAndUpdate(id, {
        name, teacher
    }, { new: true });

    res.json(updated);
};

// DELETE
exports.deleteSubject = async (req, res) => {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ message: "Subject deleted" });
};