const mongoose = require("mongoose");

const medicalReportSchema = new mongoose.Schema(
    {
        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patient",
            required: true
        },
        title: {
            type: String,
            required: true,
            trim: true
        },
        reportType: {
            type: String,
            enum: [
                "Blood Test",
                "Prescription",
                "Scan",
                "Lab Report",
                "Other"
            ],
            default: "Other"
        },
        originalFileName: {
            type: String,
            required: true
        },
        storedFileName: {
            type: String,
            required: true
        },
        mimeType: {
            type: String,
            required: true
        },
        fileSize: {
            type: Number,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model(
    "MedicalReport",
    medicalReportSchema
);