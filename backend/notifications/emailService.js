// backend/notifications/emailService.js
const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD
    }
});

const sendEmail = async (to, subject, message) => {
    try {
        await transporter.sendMail({
            from: `"ConsultLink" <${process.env.EMAIL_USERNAME}>`,
            to,
            subject,
            html: message
        });
        console.log("Email sent to", to);
    } catch (error) {
        console.log("Email error:", error.message);
    }
};

module.exports = sendEmail;
exports.appointmentBooked = (name, date, subject, teacher) => `
    <h3>Hi ${name},</h3>
    <p>Your appointment has been successfully booked.</p>
    <p><b>Subject:</b> ${subject}<br>
    <b>Teacher:</b> ${teacher}<br>
    <b>Date:</b> ${date}</p>
    <p>Thank you for using ConsultLink.</p>
`;
exports.appointmentCancelled = (name, subject) => `
    <h3>Hello ${name},</h3>
    <p>Your appointment for <b>${subject}</b> has been cancelled.</p>
`;
exports.appointmentApproved = (name, teacher) => `
    <h3>Your appointment has been approved!</h3>
    <p>Teacher: <b>${teacher}</b></p>
    <p>Please check your dashboard for details.</p>
`;