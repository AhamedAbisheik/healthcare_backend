const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/auth.middleware");

const {
    bookAppointment,
    getMyAppointments,
    cancelAppointment
} = require("../controllers/appointment.controller");

router.post("/", authenticateUser, bookAppointment);

router.get("/my-appointments", authenticateUser, getMyAppointments);

router.patch("/:id/cancel", authenticateUser, cancelAppointment);

module.exports = router;