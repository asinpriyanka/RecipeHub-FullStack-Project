import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());


// Allow uploaded images to be accessed
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));


app.use("/api/auth", authRoutes);

app.use("/api/recipes", recipeRoutes);


connectDB().then(() =>
    app.listen(process.env.PORT || 5001, () =>
        console.log("Server running")
    )
);