const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
    createCompany,
} = require("../controllers/company.controller");

// Protected Route
router.post("/create", auth, createCompany);

module.exports = router;