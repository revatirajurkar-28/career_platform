const prisma = require("../config/prisma");

const createJob = async(req, res) => {
    try {
        const {
            title,
            description,
            location,
            salary,
            type,
            experience,
            skills,
            openings,
        } = req.body;

        if (!title || !description || !location || !salary || !type) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields",
            });
        }

        const company = await prisma.company.findUnique({
            where: {
                ownerId: req.user.id,
            },
        });

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company profile not found",
            });
        }

        const job = await prisma.job.create({
            data: {
                title,
                description,
                location,
                salary,
                type,
                experience,
                skills,
                openings,
                companyId: company.id,
            },
        });

        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            job,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const getAllJobs = async(req, res) => {
    try {
        const jobs = await prisma.job.findMany({
            include: {
                company: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const getJobById = async(req, res) => {
    try {
        const { id } = req.params;

        const job = await prisma.job.findUnique({
            where: { id },
            include: {
                company: true,
            },
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        return res.status(200).json({
            success: true,
            job,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const updateJob = async(req, res) => {
    try {
        const { id } = req.params;

        const company = await prisma.company.findUnique({
            where: {
                ownerId: req.user.id,
            },
        });

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            });
        }

        const job = await prisma.job.findUnique({
            where: { id },
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        if (job.companyId !== company.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const updatedJob = await prisma.job.update({
            where: { id },
            data: req.body,
        });

        return res.status(200).json({
            success: true,
            message: "Job updated successfully",
            job: updatedJob,
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const deleteJob = async(req, res) => {
    try {
        const { id } = req.params;

        const company = await prisma.company.findUnique({
            where: {
                ownerId: req.user.id,
            },
        });

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            });
        }

        const job = await prisma.job.findUnique({
            where: { id },
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found",
            });
        }

        if (job.companyId !== company.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized",
            });
        }

        await prisma.job.delete({
            where: { id },
        });

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully",
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
};