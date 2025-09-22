// src/pages/Contact.tsx
import React, { useState } from "react";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Send } from "lucide-react";
import { motion } from "framer-motion";
import contactBg from "@/assets/contact-bg.jpg"; // Background image

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message submitted! (demo)");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div
      className="relative min-h-screen px-4 py-10"
      style={{
        backgroundImage: `url(${contactBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark transparent overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 container mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center text-white">Contact Us</h1>
        <p className="text-white/80 mb-8 text-center">
          Reach out to the Department of Agriculture, Government of Kerala for any
          queries, support, or assistance.
        </p>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto bg-white/30 dark:bg-gray-800/30 p-8 rounded-xl shadow-xl backdrop-blur-sm mb-10"
        >
          <h2 className="text-2xl font-semibold mb-6 text-white">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {["name", "email", "phone", "message"].map((field, idx) => (
              <motion.div
                key={field}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-4"
              >
                <label className="w-24 font-medium capitalize text-white">{field}:</label>
                {field !== "message" ? (
                  <input
                    type={field === "email" ? "email" : "text"}
                    value={formData[field as keyof typeof formData]}
                    onChange={(e) => handleChange(field, e.target.value)}
                    required
                    className="flex-1 px-4 py-2 rounded-lg border border-white/30 bg-white/20 text-white placeholder-white/70 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    placeholder={`Enter your ${field}`}
                  />
                ) : (
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    required
                    className="flex-1 px-4 py-2 rounded-lg border border-white/30 bg-white/20 text-white placeholder-white/70 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    placeholder="Enter your message"
                    rows={4}
                  ></textarea>
                )}
              </motion.div>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-primary text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 font-semibold mt-2"
            >
              Send <Send className="h-5 w-5" />
            </motion.button>
          </form>
        </motion.div>

        {/* Main Department Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/30 dark:bg-gray-800/30 rounded-xl p-6 shadow mb-8 backdrop-blur-sm"
        >
          <h2 className="text-xl font-semibold mb-4 text-white">Head Office</h2>
          <p className="flex items-center gap-2 text-white/80 mb-2">
            <MapPin className="h-5 w-5 text-primary" />
            Department of Agriculture, Govt of Kerala, Vikas Bhavan, Thiruvananthapuram – 695033
          </p>
          <p className="flex items-center gap-2 text-white/80 mb-2">
            <Phone className="h-5 w-5 text-primary" /> +91 471 230 1234, +91 471 230 5678
          </p>
          <p className="flex items-center gap-2 text-white/80">
            <Mail className="h-5 w-5 text-primary" /> agri-dept@kerala.gov.in
          </p>
        </motion.div>

        {/* Table of Helpline Numbers */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="overflow-x-auto bg-white/30 dark:bg-gray-800/30 rounded-xl shadow-lg p-4 mb-8 backdrop-blur-sm"
        >
          <h2 className="text-xl font-semibold mb-4 text-white">Helplines</h2>
          <table className="w-full text-left border-collapse text-white">
            <thead className="bg-white/20">
              <tr>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">Contact Details</th>
              </tr>
            </thead>
            <tbody>
              {[
                { type: "Farmer Call Centre (Toll-Free)", contact: "1800-425-1550" },
                { type: "Crop Insurance Helpline", contact: "1800-425-1661" },
                { type: "Krishi Bhavan Local Office", contact: "+91 471 245 6789" },
                { type: "Agro Advisory Service", contact: "+91 471 220 4321" },
              ].map((row, idx) => (
                <tr
                  key={idx}
                  className="odd:bg-white/10 even:bg-white/5 hover:bg-white/40 transition-all"
                >
                  <td className="px-4 py-2">{row.type}</td>
                  <td className="px-4 py-2">{row.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/30 dark:bg-gray-800/30 rounded-xl p-6 shadow flex justify-center space-x-6 backdrop-blur-sm"
        >
          <a
            href="https://facebook.com/keralagri"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600 flex items-center gap-2 transition-transform transform hover:scale-110"
          >
            <Facebook className="h-6 w-6" /> Facebook
          </a>
          <a
            href="https://twitter.com/keralagri"
            target="_blank"
            rel="noreferrer"
            className="hover:text-sky-500 flex items-center gap-2 transition-transform transform hover:scale-110"
          >
            <Twitter className="h-6 w-6" /> Twitter
          </a>
          <a
            href="https://instagram.com/keralagriculture"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-500 flex items-center gap-2 transition-transform transform hover:scale-110"
          >
            <Instagram className="h-6 w-6" /> Instagram
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
