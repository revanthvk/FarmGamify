import React, { useState } from "react";

const FarmerLogin = () => {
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
    if (data.success) {
      // ✅ Successful login → redirect to Farmer Dashboard
      window.location.href = "/farmer-dashboard";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-6">Farmer Login (OTP)</h1>

      {step === "phone" && (
        <>
          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border p-2 rounded mb-3"
          />
          <button
            onClick={requestOtp}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Get OTP
          </button>
        </>
      )}

      {step === "otp" && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="border p-2 rounded mb-3"
          />
          <button
            onClick={verifyOtp}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Verify OTP
          </button>
        </>
      )}

      {message && <p className="mt-4 text-gray-700">{message}</p>}
    </div>
  );
};

export default FarmerLogin;
