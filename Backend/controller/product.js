import { imagekit } from "../config/imgkit.js";
import prisma from "../prismaClient.js";

const uploadImage = (file) =>
    imagekit.upload({
        file: file.buffer,
        fileName: file.originalname,
        folder: "/product",
    });

// add product
const addproduct = async(req, res) => {

    try {
        const { name, price, sale, categoryId } = req.body;
        console.log("body:", req.body);
        console.log("file:", req.file);

        if (!name ||
            price === undefined ||
            price === null ||
            price === "" ||
            sale === undefined ||
            sale === null ||
            sale === "" ||
            !categoryId ||
            !req.file
        ) {
            return res.status(400).json({
                message: "name, price, sale, categoryId, and file are required",
            });
        }

        const numericPrice = Number(price);
        const numericSale = Number(sale);

        if (Number.isNaN(numericPrice) || Number.isNaN(numericSale) || numericPrice < 0 || numericSale < 0) {
            return res.status(400).json({
                message: "price and sale must be valid non-negative numbers",
            });
        }

        const categoryExists = await prisma.categorey.findUnique({
            where: { id: String(categoryId) },
        });

        if (!categoryExists) {
            return res.status(404).json({
                message: "category not found",
            });
        }

        const uploadfile = await uploadImage(req.file);

        const createproduct = await prisma.product.create({
            data: {
                name,
                price: numericPrice,
                sale: numericSale,
                categoryId: String(categoryId),
                img: uploadfile.url,
                imgid: uploadfile.fileId,
            },
        });

        return res.status(201).json({
            message: "success adding product",
            data: createproduct,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

// show product
const showproduct = async(req, res) => {
    try {
        const allproduct = await prisma.product.findMany({
            include: {
                category: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return res.status(200).json({
            message: "All product retrieved successfully",
            data: allproduct,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

// edit product
const editproduct = async(req, res) => {
    try {
        const { id } = req.params;

        const chooseproduct = await prisma.product.findUnique({
            where: { id },
        });

        if (!chooseproduct) {
            return res.status(404).json({
                message: "product not found",
            });
        }

        const data = {};

        if (req.body.name !== undefined) {
            data.name = req.body.name;
        }

        if (req.body.price !== undefined && req.body.price !== "") {
            const numericPrice = Number(req.body.price);
            if (Number.isNaN(numericPrice) || numericPrice < 0) {
                return res.status(400).json({ message: "invalid price" });
            }
            data.price = numericPrice;
        }

        if (req.body.sale !== undefined && req.body.sale !== "") {
            const numericSale = Number(req.body.sale);
            if (Number.isNaN(numericSale) || numericSale < 0) {
                return res.status(400).json({ message: "invalid sale" });
            }
            data.sale = numericSale;
        }

        if (req.body.categoryId !== undefined) {
            const categoryExists = await prisma.categorey.findUnique({
                where: { id: String(req.body.categoryId) },
            });

            if (!categoryExists) {
                return res.status(404).json({ message: "category not found" });
            }

            data.categoryId = String(req.body.categoryId);
        }

        if (req.file) {
            const uploaded = await uploadImage(req.file);

            if (chooseproduct.imgid) {
                await imagekit.deleteFile(chooseproduct.imgid);
            }

            data.img = uploaded.url;
            data.imgid = uploaded.fileId;
        }

        const updated = await prisma.product.update({
            where: { id },
            data,
        });

        return res.status(200).json({
            message: "product updated successfully",
            data: updated,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

// delete product
const deleteproduct = async(req, res) => {
    try {
        const { id } = req.params;

        const chooseid = await prisma.product.findUnique({
            where: { id },
        });

        if (!chooseid) {
            return res.status(404).json({
                message: "product not found",
            });
        }

        if (chooseid.imgid) {
            await imagekit.deleteFile(chooseid.imgid);
        }

        await prisma.product.delete({
            where: { id },
        });

        return res.status(200).json({
            message: "product deleted successfully",
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
};

export { addproduct, editproduct, showproduct, deleteproduct };