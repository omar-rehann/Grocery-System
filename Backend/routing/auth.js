import express from "express";
import { login, register, showUsers } from "../controller/auth.js";
const authrouter = express.Router();
authrouter.post("/Login", login);
authrouter.post("/Register", register);
authrouter.get("/alluser", showUsers);

export default authrouter