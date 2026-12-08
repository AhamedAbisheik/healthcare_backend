const fs = require("fs/promises");
const path = require("path");

const MedicalReport = require("../models/medicalReport.model");

const uploadDirectory = path.join(
    process.cwd(),
    "private_uploads"
);

// Upload report
const uploadMedicalReport = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a medical report"
            });
        }

        const { title, reportType } = req.body;

        if (!title || !title.trim()) {
            await fs.unlink(req.file.path);

            return res.status(400).json({
                success: false,
                message: "Report title is required"
            });
        }

        const report = await MedicalReport.create({
            patient: req.user._id,
            title: title.trim(),
            reportType: reportType || "Other",
            originalFileName: req.file.originalname,
            storedFileName: req.file.filename,
            mimeType: req.file.mimetype,
            fileSize: req.file.size
        });

        res.status(201).json({
            success: true,
            message: "Medical report uploaded successfully",
            data: report
        });

    } catch (error) {
        if (req.file) {
            await fs.unlink(req.file.path).catch(() => {});
        }

        next(error);
    }
};

// Get logged-in patient's reports
const getMyReports = async (req, res, next) => {
    try {
        const page = Math.max(
            1,
            parseInt(req.query.page, 10) || 1
        );

        const limit = Math.min(
            50,
            Math.max(1, parseInt(req.query.limit, 10) || 10)
        );

        const skip = (page - 1) * limit;

        const filter = {
            patient: req.user._id
        };

        const [reports, total] = await Promise.all([
            MedicalReport.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),

            MedicalReport.countDocuments(filter)
        ]);

        res.status(200).json({
            success: true,
            data: reports,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        next(error);
    }
};

// Download a patient's report
const downloadMedicalReport = async (req, res, next) => {
    try {
        const report = await MedicalReport.findOne({
            _id: req.params.id,
            patient: req.user._id
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Medical report not found"
            });
        }

        const filePath = path.join(
            uploadDirectory,
            report.storedFileName
        );

        res.download(
            filePath,
            report.originalFileName,
            (error) => {
                if (error && !res.headersSent) {
                    next(error);
                }
            }
        );

    } catch (error) {
        next(error);
    }
};

// Delete a patient's report
const deleteMedicalReport = async (req, res, next) => {
    try {
        const report = await MedicalReport.findOne({
            _id: req.params.id,
            patient: req.user._id
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Medical report not found"
            });
        }

        const filePath = path.join(
            uploadDirectory,
            report.storedFileName
        );

        await fs.unlink(filePath).catch((error) => {
            if (error.code !== "ENOENT") {
                throw error;
            }
        });

        await report.deleteOne();

        res.status(200).json({
            success: true,
            message: "Medical report deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    uploadMedicalReport,
    getMyReports,
    downloadMedicalReport,
    deleteMedicalReport
};