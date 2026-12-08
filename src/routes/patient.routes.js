
const express = require("express");
const router = express.Router();

// Middleware
const authenticateUser = require("../middleware/auth.middleware");
const authorizeAdmin = require("../middleware/admin.middleware");

// Controllers
const {
    getMyProfile,
    updateMyProfile,
    getAllPatients,
    getPatientById,
    updatePatientById,
    deletePatientById
} = require("../controllers/patient.controller");

// Patient profile APIs
router.get("/me", authenticateUser, getMyProfile);
router.patch("/me", authenticateUser, updateMyProfile);

// Admin-only patient management APIs
router.get("/", authenticateUser, authorizeAdmin, getAllPatients);
router.get("/:id", authenticateUser, authorizeAdmin, getPatientById);
router.patch("/:id", authenticateUser, authorizeAdmin, updatePatientById);
router.delete("/:id", authenticateUser, authorizeAdmin, deletePatientById);

module.exports = router;
