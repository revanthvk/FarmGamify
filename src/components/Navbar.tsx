import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Award, Trophy, Calendar, LogOut } from 'lucide-react';
import KeralaLogo from '@/assets/kerala-logo.jpg';

interface NavbarProps {
  userType?: 'farmer' | 'officer' | null;
  onLogout?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ userType, onLogout }) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-card border-b border-border backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 hover:scale-105 transition-transform">
          <div className="flex flex-col items-center">
            <img src={KeralaLogo} alt="Kerala Government Logo" className="h-10 w-auto" />
            <span className="text-xs font-semibold text-muted-foreground mt-1">Govt of Kerala</span>
          </div>
          <span className="hero-text text-2xl font-bold">FarmGamify</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className={`text-sm font-medium ${isActive('/') ? 'text-primary' : 'text-muted-foreground'}`}>Home</Link>
          <Link to="/about" className={`text-sm font-medium ${isActive('/about') ? 'text-primary' : 'text-muted-foreground'}`}>About Us</Link>
          <Link to="/schemes" className={`text-sm font-medium ${isActive('/schemes') ? 'text-primary' : 'text-muted-foreground'}`}>Schemes</Link>
          <Link to="/advisories" className={`text-sm font-medium ${isActive('/advisories') ? 'text-primary' : 'text-muted-foreground'}`}>Agro Advisories</Link>
          <Link to="/events" className={`text-sm font-medium ${isActive('/events') ? 'text-primary' : 'text-muted-foreground'}`}>Events</Link>
          <Link to="/leaderboard" className={`text-sm font-medium ${isActive('/leaderboard') ? 'text-primary' : 'text-muted-foreground'}`}>Leaderboard</Link>
          <Link to="/badges" className={`text-sm font-medium ${isActive('/badges') ? 'text-primary' : 'text-muted-foreground'}`}>Badges</Link>
          <Link to="/contact" className={`text-sm font-medium ${isActive('/contact') ? 'text-primary' : 'text-muted-foreground'}`}>Contact Us</Link>
        </div>

        <div className="flex items-center space-x-4">
          {userType ? (
            <Button variant="ghost" onClick={onLogout} className="flex items-center gap-2">
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          ) : (
            <Link to="/auth">
              <Button variant="farmer" size="sm">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
