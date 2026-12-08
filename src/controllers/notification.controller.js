const Notification = require("../models/notification.model");

// Get patient notifications
const getMyNotifications = async (req, res, next) => {
    try {
        const notifications = await Notification.find({
            patient: req.user._id
        }).sort({ createdAt: -1 });

        const unreadCount = await Notification.countDocuments({
            patient: req.user._id,
            isRead: false
        });

        res.status(200).json({
            success: true,
            unreadCount,
            count: notifications.length,
            data: notifications
        });

    } catch (error) {
        next(error);
    }
};

// Mark notification as read
const markNotificationAsRead = async (req, res, next) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            {
                _id: req.params.id,
                patient: req.user._id
            },
            {
                $set: { isRead: true }
            },
            {
                new: true
            }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Notification marked as read",
            data: notification
        });

    } catch (error) {
        next(error);
    }
};

// Mark all notifications as read
const markAllNotificationsAsRead = async (req, res, next) => {
    try {
        await Notification.updateMany(
            {
                patient: req.user._id,
                isRead: false
            },
            {
                $set: { isRead: true }
            }
        );

        res.status(200).json({
            success: true,
            message: "All notifications marked as read"
        });

    } catch (error) {
        next(error);
    }
};

// Delete notification
const deleteNotification = async (req, res, next) => {
    try {
        const notification = await Notification.findOneAndDelete({
            _id: req.params.id,
            patient: req.user._id
        });

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Notification deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMyNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification
};