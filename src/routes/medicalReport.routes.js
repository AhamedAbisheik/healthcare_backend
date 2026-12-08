const express = require("express");
const router = express.Router();

const authenticateUser = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const {
    uploadMedicalReport,
    getMyReports,
    downloadMedicalReport,
    deleteMedicalReport
} = require("../controllers/medicalReport.controller");

router.post(
    "/",
    authenticateUser,
    upload.single("report"),
    uploadMedicalReport
);

router.get(
    "/",
    authenticateUser,
    getMyReports
);

router.get(
    "/:id/download",
    authenticateUser,
    downloadMedicalReport
);

router.delete(
    "/:id",
    authenticateUser,
    deleteMedicalReport
);

module.exports = router;