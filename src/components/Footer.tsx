import React from 'react';
import { Leaf, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="hero-text text-xl font-bold">FarmGamify</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Promoting sustainable farming practices through gamification. 
              Making eco-friendly farming rewarding and fun for Kerala farmers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <a href="/about" className="text-muted-foreground hover:text-primary transition-colors block">
                About FarmGamify
              </a>
              <a href="/how-it-works" className="text-muted-foreground hover:text-primary transition-colors block">
                How It Works
              </a>
              <a href="/contact" className="text-muted-foreground hover:text-primary transition-colors block">
                Contact Support
              </a>
              <a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors block">
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Mission */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground text-sm">
              Empowering Kerala farmers to adopt sustainable practices through engaging 
              challenges, community recognition, and meaningful rewards.
            </p>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-muted-foreground text-sm">
            © 2025 FarmGamify. All rights reserved. <Heart className="h-4 w-4 inline text-red-500" /> Developed by CodeCrafters.
          </p>
          <p className="text-muted-foreground text-sm">
            Supporting Kerala's agricultural future
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;