// backend/notifications/notifyUser.js
const Notification = require("../models/Notification");
const sendEmail = require("./emailService");
const sendSMS = require("./smsService");

const notifyUser = async (user, title, message, email, sms) => {
    await Notification.create({
        user,
        title,
        message
    });

    if (email) sendEmail(email, title, message);
    if (sms) sendSMS(sms, message);
};

module.exports = notifyUser;