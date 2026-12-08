const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        specialization: {
            type: String,
            required: true
        },
        experience: {
            type: Number,
            required: true,
            min: 0
        },
        qualification: {
            type: String,
            required: true
        },
        consultationFee: {
            type: Number,
            required: true,
            min: 0
        },
        available: {
            type: Boolean,
            default: true
        },
        profileImage: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);