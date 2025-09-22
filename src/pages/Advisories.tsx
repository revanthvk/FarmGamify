// src/pages/Advisories.tsx
import React from 'react';
import { motion } from 'framer-motion';
import advisoryBg from '@/assets/advisory-bg.jpg'; // Add your background image in assets

const advisories = [
  {
    title: 'Monsoon Preparedness',
    description: 'Guidelines for farmers to prepare for the upcoming monsoon season.',
    date: '2025-09-20',
  },
  {
    title: 'Pest Control Measures',
    description: 'Recommended pesticides and organic solutions for pest management.',
    date: '2025-09-18',
  },
  {
    title: 'Soil Fertility Tips',
    description: 'Best practices for maintaining and improving soil health.',
    date: '2025-09-15',
  },
];

const Advisories: React.FC = () => {
  return (
    <div className="relative min-h-screen px-4 py-10">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${advisoryBg})` }}
      ></div>

      {/* Overlay for slight darkening */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-white">Latest Advisories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advisories.map((advisory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, type: 'spring', stiffness: 100 }}
              whileHover={{ scale: 1.05, boxShadow: '0px 15px 25px rgba(0,0,0,0.2)' }}
              className="bg-white/80 dark:bg-gray-800/80 p-6 rounded-xl shadow-md cursor-pointer transition-shadow duration-300 backdrop-blur-sm"
            >
              <h3 className="text-xl font-semibold mb-2">{advisory.title}</h3>
              <p className="text-sm text-gray-500">{advisory.date}</p>
              <p className="mt-2 text-gray-700 dark:text-gray-300">{advisory.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Advisories;
