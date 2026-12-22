import prisma from "../prismaClient.js";
const addorderitem = async(req, res) => {
    try {
        const { productId } = req.body;
        const qty = Number(req.body.quantity);
        if (!productId || !Number.isInteger(qty) || qty < 1) {
            return res.status(400).json({
                message: "productId, orderId and a valid quantity are required"
            });
        }
        // Check Product
        const product = await prisma.product.findUnique({
            where: { id: productId },
            include: { category: true },
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }


        // Create Order Item
        const item = await prisma.orderItem.create({
            data: {
                product: { connect: { id: productId } },
                name: product.name,
                category: product.category.name,
                img: product.img,
                price: product.price,
                sale: product.sale,
                quantity: qty,
            },
        });

        return res.status(201).json({
            message: "Item added successfully",
            data: item
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// show orders
const showorderitem = async(req, res) => {
    try {
        const allorder = await prisma.orderItem.findMany({
            orderBy: { createdAt: "desc" }
        });

        return res.status(200).json({
            message: "All orders ",
            data: allorder
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// delete order item
const deleorderitem = async(req, res) => {
    try {
        const { id } = req.params;
        const item = await prisma.orderItem.findUnique({ where: { id } });
        if (!item) {
            return res.status(404).json({ message: "Order item not found" });
        }
        await prisma.orderItem.delete({ where: { id } });

        return res.status(200).json({
            message: "Item removed from order successfully"
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
export { addorderitem, showorderitem, deleorderitem }