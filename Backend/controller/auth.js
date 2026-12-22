import prisma from "../prismaClient.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
    return jwt.sign({ userId: id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
};

const register = async(req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "name, email and password are required",
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "password must be at least 8 characters",
            });
        }

        const existEmail = await prisma.user.findUnique({ where: { email } });
        if (existEmail) {
            return res.status(409).json({
                message: "email already exists, please use another one",
            });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: { name, email, password: hashPassword },
        });

        const token = generateToken(user.id);

        return res.status(201).json({
            message: "register success",
            user: { id: user.id, name: user.name, email: user.email },
            token,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const login = async(req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "email and password are required",
            });
        }
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(401).json({
                message: "invalid email or password",
            });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({
                message: "invalid email or password",
            });
        }

        const token = generateToken(user.id);

        return res.status(200).json({
            message: "login success",
            user: { id: user.id, name: user.name, email: user.email },
            token,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
const showUsers = async(req, res) => {
    try {
        const alluser = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
            },
            orderBy: { id: "desc" },
        });
        res.status(200).json(alluser);
    } catch (error) {
        console.error("showUsers error:", error);

        res.status(500).json({ message: error.message });
    }
};
export { register, login, showUsers };