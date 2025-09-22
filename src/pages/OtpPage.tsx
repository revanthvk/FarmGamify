import React, { useState } from "react";

const OtpPage = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [message, setMessage] = useState("");

  const requestOtp = async () => {
    const res = await fetch("http://localhost:5000/api/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    const data = await res.json();
    setMessage(data.message);
    if (data.success) setStep("otp");
  };

  const verifyOtp = async () => {
    const res = await fetch("http://localhost:5000/api/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp }),
    });
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {step === "phone" && (
        <>
          <h2 className="text-xl mb-4">Enter your phone number</h2>
          <input
            type="text"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border p-2 rounded"
          />
          <button
            onClick={requestOtp}
            className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
          >
            Get OTP
          </button>
        </>
      )}

      {step === "otp" && (
        <>
          <h2 className="text-xl mb-4">Enter OTP</h2>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="border p-2 rounded"
          />
          <button
            onClick={verifyOtp}
            className="bg-green-600 text-white px-4 py-2 rounded mt-2"
          >
            Verify OTP
          </button>
        </>
      )}

      {message && <p className="mt-4 text-gray-700">{message}</p>}
    </div>
  );
};

export default OtpPage;
