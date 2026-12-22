import prisma from "../prismaClient.js";

//  add services
const addServices = async(req, res) => {
    try {
        const { icon, name, description } = req.body;
        if (!name || !icon || !description) {
            return res.status(400).json({
                message: "Name, icon and description are required"
            });
        }

        const services = await prisma.services.create({
            data: {
                name,
                icon,
                description
            }
        });

        return res.status(201).json({
            message: "Service added successfully",
            data: services
        });

    } catch (error) {
        console.log("Error:", error);
        console.log("Message:", error.message);
        return res.status(500).json({

            message: error.message
        });
    }
};

//  show services
const showServices = async(req, res) => {
    try {
        const allServices = await prisma.services.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            message: "Services retrieved successfully",
            data: allServices
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
// edit services
const editServices = async(req, res) => {
    try {
        const { id } = req.params;
        const chooseServices = await prisma.services.findUnique({
            where: { id }
        });
        if (!chooseServices) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        const data = {};
        if (req.body.icon) {
            data.icon = req.body.icon;
        }

        if (req.body.name) {
            data.name = req.body.name;
        }

        if (req.body.description) {
            data.description = req.body.description;
        }
        const updateServices = await prisma.services.update({
            where: { id },
            data
        });

        return res.status(200).json({
            message: "Service updated successfully",
            data: updateServices
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

//  delete services
const deleteServices = async(req, res) => {
    try {
        const { id } = req.params;

        const chooseServices = await prisma.services.findUnique({
            where: { id }
        });

        if (!chooseServices) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        const deletedServices = await prisma.services.delete({
            where: { id }
        });
        return res.status(200).json({
            message: "Service deleted successfully",
            data: deletedServices
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
export { addServices, editServices, showServices, deleteServices }