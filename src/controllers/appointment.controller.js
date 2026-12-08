const mongoose = require("mongoose");

const Appointment = require("../models/appointment.model");
const Doctor = require("../models/doctor.model");
const {
    createNotification
} = require("../services/notification.service");
// Book appointment
const bookAppointment = async (req, res, next) => {
    try {
        const { doctorId, appointmentDate, reason } = req.body;

        if (!doctorId || !appointmentDate || !reason) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!mongoose.isValidObjectId(doctorId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid doctor ID"
            });
        }

        const date = new Date(appointmentDate);

        if (
            Number.isNaN(date.getTime()) ||
            date <= new Date()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid future appointment date"
            });
        }

        const doctor = await Doctor.findOne({
            _id: doctorId,
            available: true
        });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found or unavailable"
            });
        }

        const appointment = await Appointment.create({
            patient: req.user._id,
            doctor: doctorId,
            appointmentDate: date,
            reason
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            data: appointment
        });

    } catch (error) {
        next(error);
    }
};

// Get logged-in patient's appointments
const getMyAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find({
            patient: req.user._id
        })
            .populate("doctor", "name specialization consultationFee")
            .sort({ appointmentDate: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments
        });

    } catch (error) {
        next(error);
    }
};

// Cancel logged-in patient's appointment
const cancelAppointment = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment ID"
            });
        }

        const appointment = await Appointment.findOne({
            _id: req.params.id,
            patient: req.user._id
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (
            appointment.status === "completed" ||
            appointment.status === "cancelled"
        ) {
            return res.status(400).json({
                success: false,
                message: "This appointment cannot be cancelled"
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully",
            data: appointment
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    bookAppointment,
    getMyAppointments,
    cancelAppointment
};