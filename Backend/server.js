import "dotenv/config";
import express from "express";
import cors from "cors";

import authrouter from "./routing/auth.js";
import project from "./routing/project.js";

const app = express();

app.use(cors({
    origin: "*"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.use("/api/authentication", authrouter);
app.use("/api/project/chooseoption", project);

export default app;