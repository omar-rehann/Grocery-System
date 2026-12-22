import prisma from "../prismaClient.js";

// add order
const addorder = async(req, res) => {
    try {
        const { userId, branchId, paymentMethod, cardLast4 } = req.body;

        if (!userId || !branchId || !paymentMethod) {
            return res.status(400).json({ message: "userId, branchId and paymentMethod are required" });
        }
        if (cardLast4 && !/^\d{4}$/.test(cardLast4)) {
            return res.status(400).json({ message: "Send only the last 4 digits" });
        }

        const cart = await prisma.orderItem.findMany({ where: { orderId: null } });
        if (cart.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        const subtotal = cart.reduce((s, i) => s + Number(i.price) * i.quantity, 0);
        const discount = cart.reduce(
            (s, i) => s + Number(i.price) * i.quantity * (Number(i.sale || 0) / 100),
            0
        );
        const tax = (subtotal - discount) * 0.14;

        const createdOrder = await prisma.order.create({
            data: {
                userId: String(userId),
                branchId: String(branchId),
                paymentMethod,
                cardLast4: cardLast4 || null,
                subtotal: subtotal.toFixed(2),
                discount: discount.toFixed(2),
                tax: tax.toFixed(2),
                totalPrice: (subtotal - discount + tax).toFixed(2),
                items: { connect: cart.map((i) => ({ id: i.id })) }, // connect مش create
            },
            include: { items: true, branch: true },
        });

        return res.status(201).json({ message: "Order created successfully", data: createdOrder });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
// show orders
const showorder = async(req, res) => {
    try {
        const allorder = await prisma.order.findMany({
            include: {
                user: { select: { id: true, name: true, email: true } },
                items: { include: { product: true } }
            },
            orderBy: { createdAt: "desc" }
        });

        return res.status(200).json({
            message: "All orders retrieved successfully",
            data: allorder
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// delete order item
const deleorder = async(req, res) => {
    try {
        const { id } = req.params;

        const item = await prisma.orderItem.findUnique({ where: { id } });
        if (!item) {
            return res.status(404).json({ message: "Order item not found" });
        }

        await prisma.order.delete({ where: { id } });

        return res.status(200).json({
            message: "Item removed from order successfully"
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export { addorder, showorder, deleorder };