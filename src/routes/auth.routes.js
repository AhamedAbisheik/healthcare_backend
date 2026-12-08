
const express = require("express");
const router = express.Router();

const {
    registerPatient,
    loginPatient
} = require("../controllers/auth.controller");

const validate = require("../middleware/validate.middleware");

const {
    registerSchema
} = require("../validations/auth.validation");

// Registration API
router.post(
    "/register",
    validate(registerSchema),
    registerPatient
);

// Login API
router.post(
    "/login",
    loginPatient
);

module.exports = router;
