import prisma from "../prismaClient.js";
// Add subscripe 
const addSubscribe = async(req, res) => {
    try {
        const { email } = req.body;
        const userid = req.params.id;
        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }
        const createSubscribe = await prisma.subscription.create({
            data: {
                email,
                userid
            }
        });
        return res.status(201).json({
            message: "Subscription added successfully",
            data: createSubscribe
        });
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "You are already subscribed!"
            });
        }

        return res.status(500).json({
            message: error.message
        });
    }
};
// show subscripe
const showsubscripe = async(req, res) => {
    try {
        const allsubscripe = await prisma.subscription.findMany({
            orderBy: {
                id: "desc"
            }
        })
        return res.status(200).json({
            message: "Services retrieved successfully",
            data: allsubscripe
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
//  delete subscripe
const deleteSubscribe = async(req, res) => {
    try {
        const { id } = req.params;

        const chooseSubscribe = await prisma.subscription.findUnique({
            where: { id }
        });

        if (!chooseSubscribe) {
            return res.status(404).json({
                message: "Subscription not found"
            });
        }

        const deletedSubscribe = await prisma.subscription.delete({
            where: { id }
        });

        return res.status(200).json({
            message: "Subscription deleted successfully",
            data: deletedSubscribe
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
export { addSubscribe, showsubscripe, deleteSubscribe }