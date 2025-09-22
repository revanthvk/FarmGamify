// src/pages/Schemes.tsx
import React from 'react';
import KeralaAgricultureSchemes from '../components/KeralaAgricultureSchemes';
import schemesBg from '@/assets/contact-bg.jpg'; // <-- Add your background image here

const Schemes: React.FC = () => {
  return (
    <div
      className="relative min-h-screen px-4 py-10"
      style={{
        backgroundImage: `url(${schemesBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Transparent overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 container mx-auto">
        <KeralaAgricultureSchemes />
      </div>
    </div>
  );
};

export default Schemes;
