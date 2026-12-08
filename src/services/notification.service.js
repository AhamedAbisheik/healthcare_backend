const Notification = require("../models/notification.model");

const createNotification = async ({
    patientId,
    title,
    message,
    type = "general",
    relatedId = null
}) => {
    return await Notification.create({
        patient: patientId,
        title,
        message,
        type,
        relatedId
    });
};

module.exports = {
    createNotification
};