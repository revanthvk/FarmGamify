import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Trophy, Medal, Award, Crown, Star, Filter, MapPin, TrendingUp } from 'lucide-react';
import dashboardBg from '@/assets/dashboard-bg.jpg';

// Mock leaderboard data
const mockLeaderboard = [
  {
    id: '1',
    rank: 1,
    name: 'Revanth',
    village: 'Kumbakonam',
    points: 1250,
    level: 3,
    badgesCount: 8,
    tasksCompleted: 25,
    avatar: 'RK',
    trend: 'up'
  },
  {
    id: '2',
    rank: 2,
    name: 'Himaja',
    village: 'Alleppey',
    points: 1180,
    level: 3,
    badgesCount: 7,
    tasksCompleted: 23,
    avatar: 'PN',
    trend: 'up'
  },
  {
    id: '3',
    rank: 3,
    name: 'Ram Prasad',
    village: 'Kozhikode',
    points: 1050,
    level: 2,
    badgesCount: 6,
    tasksCompleted: 21,
    avatar: 'SM',
    trend: 'same'
  },
  {
    id: '4',
    rank: 4,
    name: 'Bhargavi',
    village: 'Thrissur',
    points: 980,
    level: 2,
    badgesCount: 5,
    tasksCompleted: 19,
    avatar: 'LP',
    trend: 'up'
  },
  {
    id: '5',
    rank: 5,
    name: 'Ganesh',
    village: 'Kottayam',
    points: 890,
    level: 2,
    badgesCount: 5,
    tasksCompleted: 18,
    avatar: 'AK',
    trend: 'down'
  },
  {
    id: '6',
    rank: 6,
    name: 'Madhav',
    village: 'Kollam',
    points: 820,
    level: 2,
    badgesCount: 4,
    tasksCompleted: 16,
    avatar: 'MT',
    trend: 'up'
  },
  {
    id: '7',
    rank: 7,
    name: 'Uday',
    village: 'Palakkad',
    points: 750,
    level: 2,
    badgesCount: 4,
    tasksCompleted: 15,
    avatar: 'RV',
    trend: 'same'
  },
  {
    id: '8',
    rank: 8,
    name: 'Amrutha',
    village: 'Wayanad',
    points: 680,
    level: 1,
    badgesCount: 3,
    tasksCompleted: 14,
    avatar: 'SD',
    trend: 'up'
  }
];

const Leaderboard: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'village' | 'district'>('all');
  
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="h-6 w-6 text-badge-gold" />;
      case 2: return <Medal className="h-6 w-6 text-badge-silver" />;
      case 3: return <Award className="h-6 w-6 text-badge-bronze" />;
      default: return <span className="font-bold text-lg text-muted-foreground">#{rank}</span>;
    }
  };

  const getLevelName = (level: number) => {
    switch (level) {
      case 1: return '🌱 Sprout';
      case 2: return '🌿 Eco Warrior';
      case 3: return '🌍 Sustainability Hero';
      default: return '🌟 Master Farmer';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-success" />;
      case 'down': return <TrendingUp className="h-4 w-4 text-destructive rotate-180" />;
      default: return <div className="h-4 w-4" />;
    }
  };

  const getRankCardClass = (rank: number) => {
    switch (rank) {
      case 1: return 'bg-gradient-to-r from-badge-gold/10 to-badge-gold/5 border-badge-gold/30 badge-glow';
      case 2: return 'bg-gradient-to-r from-badge-silver/10 to-badge-silver/5 border-badge-silver/30';
      case 3: return 'bg-gradient-to-r from-badge-bronze/10 to-badge-bronze/5 border-badge-bronze/30';
      default: return 'bg-card/90 backdrop-blur-sm';
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${dashboardBg})` }}
    >
      <div className="min-h-screen bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <Trophy className="h-10 w-10 text-badge-gold" />
              Kerala Farmers Leaderboard
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Celebrating our top sustainable farming champions across Kerala villages
            </p>
          </div>

          {/* Filters */}
          <Card className="bg-card/90 backdrop-blur-sm mb-8 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button
                  variant={selectedFilter === 'all' ? 'farmer' : 'outline'}
                  onClick={() => setSelectedFilter('all')}
                >
                  All Kerala
                </Button>
                <Button
                  variant={selectedFilter === 'village' ? 'farmer' : 'outline'}
                  onClick={() => setSelectedFilter('village')}
                >
                  My Village
                </Button>
                <Button
                  variant={selectedFilter === 'district' ? 'farmer' : 'outline'}
                  onClick={() => setSelectedFilter('district')}
                >
                  My District
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {mockLeaderboard.slice(0, 3).map((farmer, index) => {
              const positions = [1, 0, 2]; // Second place in middle for podium effect
              const actualIndex = positions[index];
              const actualFarmer = mockLeaderboard[actualIndex];
              
              return (
                <Card 
                  key={actualFarmer.id}
                  className={`${getRankCardClass(actualFarmer.rank)} hover:shadow-xl transition-all duration-300 animate-fade-in ${
                    actualFarmer.rank === 1 ? 'md:order-2 scale-105' : actualFarmer.rank === 2 ? 'md:order-1' : 'md:order-3'
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardHeader className="text-center pb-2">
                    <div className="flex justify-center mb-4">
                      {getRankIcon(actualFarmer.rank)}
                    </div>
                    <div className="flex justify-center mb-4">
                      <Avatar className="h-16 w-16 border-4 border-background">
                        <AvatarFallback className="text-lg font-bold">{actualFarmer.avatar}</AvatarFallback>
                      </Avatar>
                    </div>
                    <CardTitle className="text-xl">{actualFarmer.name}</CardTitle>
                    <CardDescription className="flex items-center justify-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {actualFarmer.village}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center space-y-3">
                    <div className="text-3xl font-bold text-points">{actualFarmer.points}</div>
                    <div className="text-sm text-muted-foreground">Total Points</div>
                    
                    <Badge className="level-badge">{getLevelName(actualFarmer.level)}</Badge>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-badge-gold">{actualFarmer.badgesCount}</div>
                        <div className="text-muted-foreground">Badges</div>
                      </div>
                      <div>
                        <div className="font-semibold text-success">{actualFarmer.tasksCompleted}</div>
                        <div className="text-muted-foreground">Tasks</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Full Leaderboard */}
          <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Full Rankings
              </CardTitle>
              <CardDescription>
                Complete leaderboard of all farmers in Kerala
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockLeaderboard.map((farmer, index) => (
                  <Card 
                    key={farmer.id}
                    className={`${getRankCardClass(farmer.rank)} hover:shadow-lg transition-all duration-300 animate-fade-in`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-12 h-12">
                            {getRankIcon(farmer.rank)}
                          </div>
                          
                          <Avatar className="h-10 w-10">
                            <AvatarFallback>{farmer.avatar}</AvatarFallback>
                          </Avatar>
                          
                          <div>
                            <div className="font-semibold">{farmer.name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {farmer.village}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="font-bold text-lg text-points">{farmer.points}</div>
                            <div className="text-xs text-muted-foreground">points</div>
                          </div>
                          
                          <Badge className="level-badge">
                            {getLevelName(farmer.level)}
                          </Badge>
                          
                          <div className="text-center">
                            <div className="font-semibold text-badge-gold">{farmer.badgesCount}</div>
                            <div className="text-xs text-muted-foreground">badges</div>
                          </div>
                          
                          <div className="text-center">
                            <div className="font-semibold text-success">{farmer.tasksCompleted}</div>
                            <div className="text-xs text-muted-foreground">tasks</div>
                          </div>
                          
                          <div className="flex items-center">
                            {getTrendIcon(farmer.trend)}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Challenge Banner */}
          <Card className="bg-primary/10 border-primary/30 mt-8 animate-fade-in">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold hero-text mb-2">December Challenge: Water Conservation</h3>
                  <p className="text-muted-foreground">
                    Farmers implementing water-saving techniques get 2x points this month!
                  </p>
                </div>
                <Button variant="hero">
                  <Star className="mr-2 h-4 w-4" />
                  Join Challenge
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;