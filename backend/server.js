const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Store OTPs temporarily (in memory for demo)
let otpStore = {};

// Generate random 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Request OTP
app.post("/api/send-otp", (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: "Phone number required" });

  const otp = generateOTP();
  otpStore[phone] = otp;

  console.log(`✅ OTP for ${phone}: ${otp}`); // For demo, shows in backend console

  res.json({ success: true, message: "OTP sent successfully (check backend console)" });
});

// Verify OTP
app.post("/api/verify-otp", (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) return res.status(400).json({ error: "Phone and OTP required" });

  if (otpStore[phone] === otp) {
    delete otpStore[phone]; // clear OTP once used
    return res.json({ success: true, message: "OTP verified successfully" });
  }

  res.status(400).json({ success: false, message: "Invalid OTP" });
});

app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
