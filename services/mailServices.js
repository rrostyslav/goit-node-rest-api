import nodemailer from "nodemailer";

import "../config/env.js";

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: { true: true, false: false }[process.env.MAIL_SECURE] ?? true,
  auth: {
    user: process.env.MAIL_USER_EMAIL,
    pass: process.env.MAIL_USER_KEY,
  },
});

export const sendVerificationEmail = async ({ email, verificationLink }) => {
  await transporter.sendMail({
    from: process.env.MAIL_USER_EMAIL,
    to: email,
    subject: "Verify email",
    html: `<a href="${verificationLink}">${verificationLink}</a>`,
  });
};
