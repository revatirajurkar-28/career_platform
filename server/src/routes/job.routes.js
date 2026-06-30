const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
    createJob,
    getAllJobs,
    getJobById,

} = require("../controllers/job.controller");
// Protected Route
router.post("/create", auth, createJob);
router.get("/all", getAllJobs);
router.get("/:id", getJobById);

module.exports = router;