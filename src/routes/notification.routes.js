const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/auth.middleware");

const {
    getMyNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification
} = require("../controllers/notification.controller");

router.get(
    "/",
    authenticateUser,
    getMyNotifications
);

router.patch(
    "/read-all",
    authenticateUser,
    markAllNotificationsAsRead
);

router.patch(
    "/:id/read",
    authenticateUser,
    markNotificationAsRead
);

router.delete(
    "/:id",
    authenticateUser,
    deleteNotification
);

module.exports = router;