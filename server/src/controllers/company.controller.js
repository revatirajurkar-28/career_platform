const prisma = require("../config/prisma");

const createCompany = async(req, res) => {
    try {
        const { name, description, website, location, logo } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Company name is required",
            });
        }

        const existingCompany = await prisma.company.findUnique({
            where: {
                ownerId: req.user.id,
            },
        });

        if (existingCompany) {
            return res.status(400).json({
                success: false,
                message: "You already have a company profile",
            });
        }

        const company = await prisma.company.create({
            data: {
                name,
                description,
                website,
                location,
                logo,
                ownerId: req.user.id,
            },
        });

        return res.status(201).json({
            success: true,
            message: "Company created successfully",
            company,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    createCompany,
};