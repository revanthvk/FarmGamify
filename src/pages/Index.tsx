import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Users, Award, TrendingUp, Sprout, Shield } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-[80vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Farming Made Fun,<br />
            <span className="text-accent">Rewards Made Real</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slide-up">
            Join Kerala's first gamified sustainable farming platform. Complete eco-friendly tasks, 
            earn points, unlock badges, and compete with fellow farmers!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link to="/auth?type=farmer">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                <Sprout className="mr-2 h-5 w-5" />
                Login as Farmer
              </Button>
            </Link>
            <Link to="/auth?type=officer">
              <Button variant="success" size="lg" className="w-full sm:w-auto">
                <Shield className="mr-2 h-5 w-5" />
                Login as Officer
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute bottom-10 left-10 text-white/70 animate-float">
          <Leaf className="h-12 w-12" />
        </div>
        <div className="absolute top-20 right-20 text-white/70 animate-float" style={{ animationDelay: '1s' }}>
          <Award className="h-10 w-10" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold hero-text mb-4">Why Choose FarmGamify?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your farming practices with our innovative gamification approach
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 animate-fade-in">
              <CardHeader className="text-center pb-2">
                <div className="mx-auto h-16 w-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="h-8 w-8 text-success" />
                </div>
                <CardTitle>Earn Rewards</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription>
                  Complete sustainable farming tasks and earn points, badges, and recognition. 
                  Every eco-friendly action counts towards your farmer level.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="text-center pb-2">
                <div className="mx-auto h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Community</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription>
                  Connect with fellow farmers across Kerala. Share knowledge, compete in 
                  leaderboards, and participate in monthly panchayat events.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <CardHeader className="text-center pb-2">
                <div className="mx-auto h-16 w-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="h-8 w-8 text-level" />
                </div>
                <CardTitle>Track Progress</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription>
                  Monitor your sustainable farming journey with detailed analytics, 
                  progress tracking, and achievement milestones.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl font-bold hero-text mb-2">500+</div>
              <div className="text-muted-foreground">Active Farmers</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="text-4xl font-bold hero-text mb-2">50+</div>
              <div className="text-muted-foreground">Villages</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl font-bold hero-text mb-2">1000+</div>
              <div className="text-muted-foreground">Tasks Completed</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl font-bold hero-text mb-2">25+</div>
              <div className="text-muted-foreground">Badges Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold hero-text mb-4">
            Ready to Start Your Sustainable Journey?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join hundreds of Kerala farmers who are already making their farming practices 
            more sustainable and rewarding.
          </p>
          <Link to="/auth">
            <Button variant="hero" size="lg">
              <Leaf className="mr-2 h-5 w-5" />
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;