import { imagekit } from "../config/imgkit.js";
import prisma from "../prismaClient.js";
const uploadImage = (file) =>
    imagekit.upload({
        file: file.buffer,
        fileName: file.originalname,
        folder: "/branches",
    });
// add branch
const addbranch = async(req, res) => {
    try {
        const { name, location, phonenumber, starttime, endtime } = req.body;
        if (!name || !location || !phonenumber || !starttime || !endtime || !req.file) {
            return res.status(400).json({
                message: "Name or image or location or starttime and endtime file is required"
            });
        }
        const uploadfile = await uploadImage(req.file);
        const createbranch = await prisma.branch.create({
            data: {
                name,
                location,
                phonenumber,
                starttime,
                endtime,
                img: uploadfile.url,
                imgid: uploadfile.fileId
            }
        });
        res.status(201).json({
            message: "sucsses all add categorey",
            data: createbranch
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
//show branch
const showbranch = async(req, res) => {
    try {
        const allbranch = await prisma.branch.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });
        return res.status(200).json({
            message: "All barnch retrieved successfully",
            data: allbranch
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
// edit branch
const editbarnch = async(req, res) => {
    try {
        const { id } = req.params;
        const choosebarnch = await prisma.branch.findUnique({
            where: { id }
        });
        if (!choosebarnch) {
            return res.status(404).json({
                message: "branch not found"
            });
        }
        const data = {};
        if (req.body.name) {
            data.name = req.body.name;
        }
        if (req.body.location) {
            data.location = req.body.location;
        }
        if (req.body.phonenumber) {
            data.phonenumber = req.body.phonenumber;
        }
        if (req.body.starttime) {
            data.starttime = req.body.starttime;
        }
        if (req.body.endtime) {
            data.endtime = req.body.endtime;
        }
        if (req.file) {
            const uploaded = await uploadImage(req.file);

            if (choosebarnch.imgid) {
                await imagekit.deleteFile(choosebarnch.imgid);
            }

            data.img = uploaded.url;
            data.imgid = uploaded.fileId;
        }
        const updated = await prisma.branch.update({
            where: { id },
            data
        });
        return res.status(200).json({
            message: "barnch updated successfully",
            data: updated
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};
//  delete branch
const deletebranch = async(req, res) => {
    try {
        const { id } = req.params;
        const chooseid = await prisma.branch.findUnique({
            where: {
                id
            }
        })
        if (!chooseid) {
            return res.status(404).json({
                message: "branch not found"
            });
        }
        if (chooseid.imageId) await imagekit.deleteFile(chooseid.imageId);
        await prisma.branch.delete({ where: { id } });
        res.json({ message: "branch deleted" });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}
export { addbranch, editbarnch, showbranch, deletebranch }