const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    fullName: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Admin", AdminSchema);