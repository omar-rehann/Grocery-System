import { imagekit } from "../config/imgkit.js";
import prisma from "../prismaClient.js";
//  add categorey
const uploadImage = (file) =>
    imagekit.upload({
        file: file.buffer,
        fileName: file.originalname,
        folder: "/categories",
    });
// add categorey
const addcategorey = async(req, res) => {
    try {
        const { name } = req.body;
        if (!name || !req.file) {
            return res.status(400).json({
                message: "Name or image file is required"
            });
        }
        const uploadfile = await uploadImage(req.file);
        const createcategorey = await prisma.categorey.create({
            data: {
                name,
                img: uploadfile.url,
                imgid: uploadfile.fileId
            }
        });
        res.status(201).json({
            message: "sucsses all add categorey",
            data: createcategorey
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
//show categorey
const showcategorey = async(req, res) => {
    try {
        const allCategories = await prisma.categorey.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
        return res.status(200).json({
            message: "All categories retrieved successfully",
            data: allCategories
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
// edit categorey
const editCategory = async(req, res) => {
    try {
        const { id } = req.params;
        const chooseCategory = await prisma.categorey.findUnique({
            where: { id }
        });
        if (!chooseCategory) {
            return res.status(404).json({
                message: "Category not found"
            });
        }
        const data = {};
        if (req.body.name) {
            data.name = req.body.name;
        }
        if (req.file) {
            const uploaded = await uploadImage(req.file);

            if (chooseCategory.imgid) {
                await imagekit.deleteFile(chooseCategory.imgid);
            }

            data.img = uploaded.url;
            data.imgid = uploaded.fileId;
        }
        const updated = await prisma.categorey.update({
            where: { id },
            data
        });
        return res.status(200).json({
            message: "Category updated successfully",
            data: updated
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
//  delete categorey
const deletecategorey = async(req, res) => {
    try {
        const { id } = req.params;
        const chooseid = await prisma.categorey.findUnique({
            where: {
                id
            }
        })
        if (!chooseid) {
            return res.status(404).json({
                message: "Category not found"
            });
        }
        if (chooseid.imageId) await imagekit.deleteFile(chooseid.imageId);
        await prisma.categorey.delete({ where: { id } });;
        res.json({ message: "Category deleted" });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}
export { addcategorey, editCategory, showcategorey, deletecategorey }