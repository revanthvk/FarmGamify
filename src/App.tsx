import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AuthPage from "./pages/AuthPage";
import FarmerDashboard from "./pages/FarmerDashboard";
import OfficerDashboard from "./pages/OfficerDashboard";
import Leaderboard from "./pages/Leaderboard";
import BadgesShowcase from "./pages/BadgesShowcase";
import ContactPage from './pages/ContactPage';
import Events from "./pages/Events";
import Advisories from "./pages/Advisories"; 
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./pages/About";
import Schemes from "./pages/Schemes"; // ✅ Make sure this file exists
import OtpPage from "./pages/OtpPage";
import KeralaAgricultureSchemes from "./components/KeralaAgricultureSchemes";




const queryClient = new QueryClient();

const App = () => {
  const [user, setUser] = useState<{ type: "farmer" | "officer"; name: string } | null>(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-background">
            <Navbar userType={user?.type || null} onLogout={handleLogout} />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<AuthPage onLogin={setUser} />} />
                <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
                <Route path="/officer-dashboard" element={<OfficerDashboard />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/badges" element={<BadgesShowcase />} />
                <Route path="/events" element={<Events />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/advisories" element={<Advisories />} /> 
                <Route path="/Schemes" element={<Schemes />} /> {/* ✅ Lowercase path */}
                <Route path="/about" element={<About />} />
                <Route path="/otp" element={<OtpPage />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
