const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
    applyJob,
    getMyApplications,
    getCompanyApplications,
    updateApplicationStatus,
} = require("../controllers/application.controller");

router.post("/apply/:jobId", auth, applyJob);

router.get("/my", auth, getMyApplications);

router.get("/company", auth, getCompanyApplications);

router.put("/status/:id", auth, updateApplicationStatus);

module.exports = router;