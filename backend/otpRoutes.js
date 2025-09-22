// otpRoutes.js
import express from "express";
import twilio from "twilio";

const router = express.Router();

// Twilio credentials
const accountSid = "YOUR_TWILIO_ACCOUNT_SID"; // replace with your Twilio SID
const authToken = "YOUR_TWILIO_AUTH_TOKEN";   // replace with your Twilio auth token
const client = twilio(accountSid, authToken);

// In-memory store for OTPs (for demo purposes)
const otpStore = {};

// Send OTP
router.post("/send-otp", async (req, res) => {
  const { phone } = req.body;

  if (!phone) return res.status(400).json({ success: false, message: "Phone required" });

  const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP
  otpStore[phone] = otp;

  try {
    await client.messages.create({
      body: `Your OTP is ${otp}`,
      from: "+1234567890", // your Twilio number
      to: phone,           // recipient phone number
    });

    console.log(`OTP for ${phone} is ${otp}`); // optional log
    res.json({ success: true, message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
});

// Verify OTP
router.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (otpStore[phone] && parseInt(otp) === otpStore[phone]) {
    delete otpStore[phone]; // OTP can be used only once
    return res.json({ success: true, message: "OTP verified successfully" });
  }

  res.status(400).json({ success: false, message: "Invalid OTP" });
});

export default router;
