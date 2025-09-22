import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BadgeCard from "@/components/BadgeCard";
import { Award, Star, Lock, Trophy, Filter, Sparkles } from 'lucide-react';
import dashboardBg from '@/assets/dashboard-bg.jpg';

// Mock badges data
const mockBadges = [
  {
    id: '1',
    name: 'Water Saver',
    description: 'Implement water-efficient irrigation systems and reduce water consumption by 30%',
    icon: '💧',
    pointsRequired: 100,
    rarity: 'common' as const,
    unlocked: true,
    category: 'water'
  },
  {
    id: '2',
    name: 'Soil Doctor',
    description: 'Create organic compost and improve soil health through natural methods',
    icon: '🪴',
    pointsRequired: 75,
    rarity: 'common' as const,
    unlocked: true,
    category: 'soil'
  },
  {
    id: '3',
    name: 'Coconut Ninja',
    description: 'Master sustainable coconut farming techniques and intercropping',
    icon: '🥥',
    pointsRequired: 200,
    rarity: 'rare' as const,
    unlocked: false,
    category: 'crops'
  },
  {
    id: '4',
    name: 'Eco Warrior',
    description: 'Complete 10 advanced sustainable farming tasks',
    icon: '🌿',
    pointsRequired: 300,
    rarity: 'rare' as const,
    unlocked: false,
    category: 'general'
  },
  {
    id: '5',
    name: 'Pest Control Master',
    description: 'Use natural pest control methods without harmful chemicals',
    icon: '🐛',
    pointsRequired: 150,
    rarity: 'common' as const,
    unlocked: true,
    category: 'protection'
  },
  {
    id: '6',
    name: 'Harvest King',
    description: 'Achieve exceptional yield using sustainable practices',
    icon: '👑',
    pointsRequired: 500,
    rarity: 'epic' as const,
    unlocked: false,
    category: 'general'
  },
  {
    id: '7',
    name: 'Spice Garden Expert',
    description: 'Successfully cultivate Kerala\'s traditional spice varieties',
    icon: '🌶️',
    pointsRequired: 250,
    rarity: 'rare' as const,
    unlocked: false,
    category: 'crops'
  },
  {
    id: '8',
    name: 'Rice Paddy Champion',
    description: 'Implement sustainable rice cultivation in traditional paddy fields',
    icon: '🌾',
    pointsRequired: 180,
    rarity: 'common' as const,
    unlocked: true,
    category: 'crops'
  },
  {
    id: '9',
    name: 'Sustainability Legend',
    description: 'The ultimate badge for complete mastery of sustainable farming',
    icon: '🏆',
    pointsRequired: 1000,
    rarity: 'legendary' as const,
    unlocked: false,
    category: 'general'
  },
  {
    id: '10',
    name: 'Community Leader',
    description: 'Help 5 fellow farmers complete their sustainable farming tasks',
    icon: '🤝',
    pointsRequired: 350,
    rarity: 'epic' as const,
    unlocked: false,
    category: 'community'
  },
  {
    id: '11',
    name: 'Banana Plantation Pro',
    description: 'Optimize banana cultivation using sustainable methods',
    icon: '🍌',
    pointsRequired: 120,
    rarity: 'common' as const,
    unlocked: false,
    category: 'crops'
  },
  {
    id: '12',
    name: 'Green Energy Pioneer',
    description: 'Implement renewable energy solutions in farming operations',
    icon: '⚡',
    pointsRequired: 400,
    rarity: 'epic' as const,
    unlocked: false,
    category: 'energy'
  }
];

const BadgesShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Badges', icon: '🏆' },
    { id: 'water', name: 'Water Management', icon: '💧' },
    { id: 'soil', name: 'Soil Health', icon: '🪴' },
    { id: 'crops', name: 'Crop Cultivation', icon: '🌾' },
    { id: 'protection', name: 'Plant Protection', icon: '🛡️' },
    { id: 'energy', name: 'Green Energy', icon: '⚡' },
    { id: 'community', name: 'Community', icon: '🤝' },
    { id: 'general', name: 'General Achievement', icon: '🌟' }
  ];

  const rarities = [
    { id: 'all', name: 'All Rarities', color: 'text-foreground' },
    { id: 'common', name: 'Common', color: 'text-badge-silver' },
    { id: 'rare', name: 'Rare', color: 'text-primary' },
    { id: 'epic', name: 'Epic', color: 'text-badge-bronze' },
    { id: 'legendary', name: 'Legendary', color: 'text-badge-gold' }
  ];

  const filteredBadges = mockBadges.filter(badge => {
    const categoryMatch = selectedCategory === 'all' || badge.category === selectedCategory;
    const rarityMatch = selectedRarity === 'all' || badge.rarity === selectedRarity;
    return categoryMatch && rarityMatch;
  });

  const unlockedCount = mockBadges.filter(badge => badge.unlocked).length;
  const totalCount = mockBadges.length;
  const completionPercentage = Math.round((unlockedCount / totalCount) * 100);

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
              <Award className="h-10 w-10 text-badge-gold animate-pulse-nature" />
              Badge Collection
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Unlock achievements by completing sustainable farming tasks and milestones
            </p>
          </div>

          {/* Progress Overview */}
          <Card className="bg-card/90 backdrop-blur-sm mb-8 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Collection Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold hero-text mb-2">{unlockedCount}/{totalCount}</div>
                  <div className="text-sm text-muted-foreground">Badges Unlocked</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success mb-2">{completionPercentage}%</div>
                  <div className="text-sm text-muted-foreground">Collection Complete</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-badge-gold mb-2">
                    {mockBadges.filter(b => b.rarity === 'legendary' && b.unlocked).length}
                  </div>
                  <div className="text-sm text-muted-foreground">Legendary Badges</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-points mb-2">
                    {mockBadges.filter(b => b.unlocked).reduce((sum, badge) => sum + badge.pointsRequired, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Points Earned</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card className="bg-card/90 backdrop-blur-sm mb-8 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="category">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="category">By Category</TabsTrigger>
                  <TabsTrigger value="rarity">By Rarity</TabsTrigger>
                </TabsList>
                
                <TabsContent value="category" className="mt-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
                    {categories.map((category) => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? 'farmer' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedCategory(category.id)}
                        className="flex items-center gap-1 text-xs"
                      >
                        <span>{category.icon}</span>
                        <span className="hidden sm:inline">{category.name}</span>
                      </Button>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="rarity" className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {rarities.map((rarity) => (
                      <Button
                        key={rarity.id}
                        variant={selectedRarity === rarity.id ? 'farmer' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedRarity(rarity.id)}
                        className={rarity.color}
                      >
                        <Star className="mr-1 h-3 w-3" />
                        {rarity.name}
                      </Button>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Special Achievements Section */}
          <Card className="bg-gradient-to-r from-badge-gold/10 to-badge-gold/5 border-badge-gold/30 mb-8 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-badge-gold" />
                Featured Achievement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold hero-text mb-2">🏆 Sustainability Legend</h3>
                  <p className="text-muted-foreground">
                    The ultimate badge for complete mastery of sustainable farming. Only the most dedicated farmers earn this prestigious honor.
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <Badge className="bg-badge-gold text-foreground">
                      <Star className="h-3 w-3 mr-1" />
                      LEGENDARY
                    </Badge>
                    <Badge variant="outline">
                      <Award className="h-3 w-3 mr-1" />
                      1000 points required
                    </Badge>
                  </div>
                </div>
                <div className="text-6xl animate-float">🏆</div>
              </div>
            </CardContent>
          </Card>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBadges.map((badge, index) => (
              <div 
                key={badge.id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <BadgeCard badge={badge} showLocked={true} />
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredBadges.length === 0 && (
            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
              <CardContent className="text-center py-12">
                <Lock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No badges found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters to see more badges.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Achievement Tips */}
          <Card className="bg-primary/10 border-primary/30 mt-8 animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Tips for Earning Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">🎯 Complete Daily Tasks</h4>
                  <p className="text-muted-foreground">
                    Regular completion of farming tasks is the fastest way to earn points and unlock badges.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">🤝 Help Others</h4>
                  <p className="text-muted-foreground">
                    Sharing knowledge and helping fellow farmers can unlock community badges.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">🌱 Try New Techniques</h4>
                  <p className="text-muted-foreground">
                    Experimenting with different sustainable practices unlocks specialized badges.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">📈 Track Progress</h4>
                  <p className="text-muted-foreground">
                    Monitor your farming improvements to qualify for achievement milestones.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BadgesShowcase;