// src/pages/About.tsx
import React from "react";
import agriBg from "../assets/agriculture-bg.jpg";
import KeralaLogo from "../assets/kerala-logo.jpg";


const About: React.FC = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col"
      style={{ backgroundImage: `url(${agriBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 container mx-auto px-4 py-16 text-white">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <img src={KeralaLogo} alt="Kerala Government Logo" className="h-16 w-auto" />
          <h1 className="text-3xl font-bold">About FarmGamify</h1>
        </div>

        {/* About Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p className="text-base leading-relaxed">
            FarmGamify is designed to promote sustainable farming practices across Kerala.
            Farmers can learn, participate in agricultural tasks, and earn rewards, points, and badges
            for completing tasks such as soil testing, irrigation management, and crop monitoring.
            Officers can monitor submissions, approve tasks, and ensure best practices are followed.
          </p>
        </section>

        {/* How It Works */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Farmers complete assigned tasks and upload images/videos as proof.</li>
            <li>Officers review submissions and approve them based on quality and correctness.</li>
            <li>Approved tasks earn farmers points and badges, motivating them to follow sustainable practices.</li>
            <li>Leaderboards and badges showcase top-performing farmers, creating healthy competition.</li>
          </ul>
        </section>

        {/* Vision Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
          <p className="text-base leading-relaxed">
            We aim to modernize agriculture in Kerala by integrating gamification and technology,
            helping farmers adopt eco-friendly practices, improve productivity, and learn continuously.
          </p>
        </section>

        {/* Contact / Learn More CTA */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">Get Involved</h2>
          <p className="text-base leading-relaxed mb-4">
            Join FarmGamify today to start earning points and badges, improve your farming techniques,
            and contribute to sustainable agriculture in Kerala.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-primary/90 transition"
          >
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
};

export default About;
