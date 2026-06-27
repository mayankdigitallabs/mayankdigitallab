import nodemailer from "nodemailer";

// SMTP transport for Zoho Mail (hello@mayankdigitallabs.in is hosted on Zoho India).
// Env var names keep the GMAIL_ prefix for backwards compatibility with the Vercel
// environment - the values now hold Zoho credentials, not Google ones.
export const transporter = nodemailer.createTransport({
  host: "smtp.zoho.in",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 15_000,
});
