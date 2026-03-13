import bcrypt from "bcryptjs";
import gravatar from "gravatar";
import jwt from "jsonwebtoken";
import { mkdir, rename, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import "../config/env.js";
import HttpError from "../helpers/HttpError.js";
import {
  createUser,
  getUserByEmail,
  updateUserAvatar,
  updateUserToken,
} from "../services/authServices.js";
import { authSchema } from "../schemas/authSchemas.js";

const JWT_SECRET = process.env.JWT_SECRET ?? "secret-key";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const avatarsPath = path.join(__dirname, "..", "public", "avatars");

export const register = async (req, res, next) => {
  try {
    const { error, value } = authSchema.validate(req.body);

    if (error) {
      throw HttpError(400, error.message);
    }

    const existingUser = await getUserByEmail(value.email);

    if (existingUser) {
      throw HttpError(409, "Email in use");
    }

    const password = await bcrypt.hash(value.password, 10);
    const avatarURL = gravatar.url(value.email, { s: "250" }, true);
    const user = await createUser({ ...value, password, avatarURL });

    res.status(201).json({
      user: {
        email: user.email,
        subscription: user.subscription,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { error, value } = authSchema.validate(req.body);

    if (error) {
      throw HttpError(400, error.message);
    }

    const user = await getUserByEmail(value.email);

    if (!user) {
      throw HttpError(401, "Email or password is wrong");
    }

    const isMatch = await bcrypt.compare(value.password, user.password);

    if (!isMatch) {
      throw HttpError(401, "Email or password is wrong");
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "23h" });

    await updateUserToken(user.id, token);

    res.status(200).json({
      token,
      user: {
        email: user.email,
        subscription: user.subscription,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const user = await updateUserToken(req.user.id, null);

    if (!user) {
      throw HttpError(401, "Not authorized");
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const getCurrent = async (req, res) => {
  res.status(200).json({
    email: req.user.email,
    subscription: req.user.subscription,
  });
};

export const updateAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      throw HttpError(400, "Avatar is required");
    }

    await mkdir(avatarsPath, { recursive: true });

    const avatarFileName = `${req.user.id}_${Date.now()}${path.extname(
      req.file.originalname,
    )}`;
    const destinationPath = path.join(avatarsPath, avatarFileName);

    await rename(req.file.path, destinationPath);

    const avatarURL = `/avatars/${avatarFileName}`;
    await updateUserAvatar(req.user.id, avatarURL);

    res.status(200).json({ avatarURL });
  } catch (error) {
    if (req.file) {
      await unlink(req.file.path).catch(() => {});
    }

    next(error);
  }
};
