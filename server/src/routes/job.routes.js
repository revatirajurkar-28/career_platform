const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");

const {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
} = require("../controllers/job.controller");

router.post("/create", auth, createJob);
router.get("/all", getAllJobs);
router.get("/:id", getJobById);
router.put("/:id", auth, updateJob);
router.delete("/:id", auth, deleteJob);

module.exports = router;