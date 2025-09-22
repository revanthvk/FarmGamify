import React from "react";

const Home: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Welcome to FarmGamify</h1>
      <p className="text-muted-foreground">
        FarmGamify is an initiative by the Government of Kerala to encourage
        farmers through gamification, rewards, and real-time agro-advisories.
        Farmers can track their progress, earn badges, and access schemes &
        subsidies easily.
      </p>
    </div>
  );
};

export default Home;
