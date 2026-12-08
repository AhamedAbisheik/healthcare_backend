const jwt = require("jsonwebtoken");
const Patient = require("../models/patient.model");

const authenticateUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required"
            });
        }

        const token = authHeader.split(" ")[1];

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Find logged-in patient
        const patient = await Patient.findById(decoded.sub);

        if (!patient) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        // Attach patient information to request
        req.user = patient;

        next();

    } catch (error) {
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        next(error);
    }
};

module.exports = authenticateUser;