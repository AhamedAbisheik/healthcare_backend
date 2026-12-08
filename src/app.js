const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/auth.routes");
const patientRoutes = require("./routes/patient.routes");
const doctorRoutes = require("./routes/doctor.routes");
const appointmentRoutes = require("./routes/appointment.routes");
const medicalReportRoutes = require("./routes/medicalReport.routes");
const notificationRoutes = require("./routes/notification.routes");

const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(helmet());
app.use(cors());

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({
    extended: true,
    limit: "10kb"
}));

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Healthcare Backend API is running"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Server is healthy"
    });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/medical-reports", medicalReportRoutes);
app.use("/api/notifications", notificationRoutes);

// Error handler must be last
app.use(errorHandler);

module.exports = app;