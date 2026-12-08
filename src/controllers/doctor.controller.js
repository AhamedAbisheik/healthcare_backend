const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Patient = require("../models/patient.model");
// Get all available doctors
const getAllDoctors = async (req, res, next) => {
    try {
        const doctors = await Doctor.find({
            available: true
        }).sort({ name: 1 });

        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors
        });
    } catch (error) {
        next(error);
    }
};

// Get doctor by ID
const getDoctorById = async (req, res, next) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (!doctor || !doctor.available) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            success: true,
            data: doctor
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllDoctors,
    getDoctorById
};