const prisma = require("../config/prisma");

// ======================= APPLY JOB =======================

const applyJob = async(req, res) => {
    try {

        const { jobId } = req.params;

        if (req.user.role !== "STUDENT") {
            return res.status(403).json({
                success: false,
                message: "Only students can apply for jobs"
            });
        }

        const job = await prisma.job.findUnique({
            where: {
                id: jobId
            }
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        const alreadyApplied = await prisma.application.findUnique({
            where: {
                studentId_jobId: {
                    studentId: req.user.id,
                    jobId
                }
            }
        });

        if (alreadyApplied) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job"
            });
        }

        const application = await prisma.application.create({
            data: {
                studentId: req.user.id,
                jobId
            }
        });

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            application
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};

// ======================= STUDENT APPLICATIONS =======================

const getMyApplications = async(req, res) => {

    try {

        const applications = await prisma.application.findMany({
            where: {
                studentId: req.user.id
            },
            include: {
                job: {
                    include: {
                        company: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

// ======================= COMPANY APPLICATIONS =======================

const getCompanyApplications = async(req, res) => {

    try {

        if (req.user.role !== "COMPANY") {
            return res.status(403).json({
                success: false,
                message: "Only company can view applicants"
            });
        }

        const company = await prisma.company.findUnique({
            where: {
                ownerId: req.user.id
            }
        });

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company profile not found"
            });
        }

        const applications = await prisma.application.findMany({
            where: {
                job: {
                    companyId: company.id
                }
            },
            include: {
                student: {
                    select: {
                        id: true,
                        fullName: true,
                        email: true
                    }
                },
                job: true
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

// ======================= ACCEPT / REJECT =======================

const updateApplicationStatus = async(req, res) => {

    try {

        if (req.user.role !== "COMPANY") {
            return res.status(403).json({
                success: false,
                message: "Only company can update applications"
            });
        }

        const { id } = req.params;
        const { status } = req.body;

        const company = await prisma.company.findUnique({
            where: {
                ownerId: req.user.id
            }
        });

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company profile not found"
            });
        }

        const application = await prisma.application.findUnique({
            where: {
                id
            },
            include: {
                job: true
            }
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        if (application.job.companyId !== company.id) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const updatedApplication = await prisma.application.update({
            where: {
                id
            },
            data: {
                status
            }
        });

        return res.status(200).json({
            success: true,
            message: "Application updated successfully",
            application: updatedApplication
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

module.exports = {
    applyJob,
    getMyApplications,
    getCompanyApplications,
    updateApplicationStatus
};