import express from "express";

import {
  getCurrent,
  login,
  logout,
  register,
  resendVerificationEmail,
  updateAvatar,
  verifyEmail,
} from "../controllers/authControllers.js";
import authenticate from "../middlewares/authenticate.js";
import upload from "../middlewares/upload.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", authenticate, logout);
authRouter.post("/verify", resendVerificationEmail);
authRouter.get("/verify/:verificationToken", verifyEmail);
authRouter.get("/current", authenticate, getCurrent);
authRouter.patch("/avatars", authenticate, upload.single("avatar"), updateAvatar);

export default authRouter;
