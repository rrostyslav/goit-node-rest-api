import express from "express";
import morgan from "morgan";
import cors from "cors";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import "./config/env.js";
import passport from "./config/passport.js";
import authRouter from "./routes/authRouter.js";
import contactsRouter from "./routes/contactsRouter.js";
import { initDatabase } from "./db/sequelize.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicPath = path.join(__dirname, "public");
const avatarsPath = path.join(publicPath, "avatars");
const tempPath = path.join(__dirname, "temp");

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());
app.use(passport.initialize());
app.use(express.static(publicPath));

app.use("/api/auth", authRouter);
app.use("/api/contacts", contactsRouter);

app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  const { status = 500, message = "Server error" } = err;
  res.status(status).json({ message });
});

const startServer = async () => {
  await mkdir(tempPath, { recursive: true });
  await mkdir(avatarsPath, { recursive: true });
  await initDatabase();

  app.listen(3000, () => {
    console.log("Server is running. Use our API on port: 3000");
  });
};

startServer();
