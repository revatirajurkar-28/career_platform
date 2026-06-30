const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
    register,
    login,
    getMe,
} = require("../controllers/auth.controller");

// Public Routes
router.post("/register", register);
router.post("/login", login);

// Protected Route
router.get("/me", auth, getMe);

module.exports = router;