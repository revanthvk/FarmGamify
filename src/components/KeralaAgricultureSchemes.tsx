// src/components/KeralaAgricultureSchemes.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Scheme = {
  title: string;
  category: string;
  description: string;
  link: string;
};

const schemes: Scheme[] = [
  {
    title: 'Kerala Organic Farming Scheme',
    category: 'Organic Farming',
    description: 'Promotes organic farming practices and provides financial assistance to farmers.',
    link: 'https://keralaagriculture.gov.in',
  },
  {
    title: 'Kerala Irrigation Support',
    category: 'Irrigation',
    description: 'Financial and technical support for small-scale irrigation projects.',
    link: 'https://keralaagriculture.gov.in',
  },
  {
    title: 'Farm Mechanization Scheme',
    category: 'Mechanization',
    description: 'Provides subsidies for farm machinery to improve productivity.',
    link: 'https://keralaagriculture.gov.in',
  },
  {
    title: 'Crop Insurance Program',
    category: 'Insurance',
    description: 'Protects farmers against crop loss due to natural disasters.',
    link: 'https://keralaagriculture.gov.in',
  },
];

const KeralaAgricultureSchemes = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setActiveIndex(index);
    setTimeout(() => setActiveIndex(null), 500); // remove blink after 0.5s
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8">Kerala Agriculture Schemes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schemes.map((scheme, index) => (
          <motion.a
            key={index}
            href={scheme.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(index)}
            className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg transition-shadow duration-300 ${
              activeIndex === index ? 'animate-blink' : ''
            }`}
          >
            <p className="text-sm text-green-500 font-semibold">{scheme.category}</p>
            <h3 className="text-xl font-bold mt-2 mb-4">{scheme.title}</h3>
            <p className="text-gray-700 dark:text-gray-300">{scheme.description}</p>
          </motion.a>
        ))}
      </div>

      {/* Add CSS for blink animation */}
      <style>
        {`
          @keyframes blink {
            0% { background-color: #fef3c7; }
            50% { background-color: #fde68a; }
            100% { background-color: #fef3c7; }
          }
          .animate-blink {
            animation: blink 0.5s ease-in-out;
          }
        `}
      </style>
    </div>
  );
};

export default KeralaAgricultureSchemes;
