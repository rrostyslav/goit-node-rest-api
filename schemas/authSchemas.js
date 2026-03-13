import Joi from "joi";

export const authSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().trim().min(6).required(),
});

export const emailSchema = Joi.object({
  email: Joi.string().trim().email().required(),
});
