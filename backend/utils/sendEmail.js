// utils/sendEmail.js
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendEmail({ to, subject, html, text }) {
  const from = process.env.FROM_EMAIL || process.env.EMAIL_USER;
  const mailOptions = { from, to, subject, html, text };
  return transporter.sendMail(mailOptions);
}

module.exports = sendEmail;
