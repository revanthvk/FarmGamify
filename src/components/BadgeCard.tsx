import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Lock, Star } from 'lucide-react';

interface BadgeData {
  id: string;
  name: string;
  description: string;
  icon: string;
  pointsRequired: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked?: boolean;
}

interface BadgeCardProps {
  badge: BadgeData;
  showLocked?: boolean;
}

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case 'common': return 'bg-badge-silver text-foreground';
    case 'rare': return 'bg-primary text-primary-foreground';
    case 'epic': return 'bg-badge-bronze text-white';
    case 'legendary': return 'bg-badge-gold text-foreground';
    default: return 'bg-muted text-muted-foreground';
  }
};

const BadgeCard: React.FC<BadgeCardProps> = ({ badge, showLocked = true }) => {
  const isLocked = !badge.unlocked && showLocked;

  return (
    <Card className={`hover:shadow-lg transition-all duration-300 animate-fade-in ${
      badge.unlocked ? 'badge-glow' : 'opacity-60'
    } ${isLocked ? 'border-dashed' : ''}`}>
      <CardHeader className="text-center pb-2">
        <div className="flex justify-center mb-2">
          {isLocked ? (
            <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center">
              <Lock className="h-8 w-8 text-muted-foreground" />
            </div>
          ) : (
            <div className="text-6xl animate-bounce-gentle">{badge.icon}</div>
          )}
        </div>
        
        <CardTitle className={`text-lg ${isLocked ? 'text-muted-foreground' : ''}`}>
          {badge.name}
        </CardTitle>
        
        <div className="flex justify-center">
          <Badge className={getRarityColor(badge.rarity)} variant="secondary">
            <Star className="h-3 w-3 mr-1" />
            {badge.rarity.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="text-center space-y-3">
        <CardDescription className={isLocked ? 'text-muted-foreground' : ''}>
          {badge.description}
        </CardDescription>
        
        <div className="flex items-center justify-center gap-2 text-sm">
          <Award className="h-4 w-4 text-points" />
          <span className={`font-medium ${isLocked ? 'text-muted-foreground' : 'text-points'}`}>
            {badge.pointsRequired} points required
          </span>
        </div>
        
        {badge.unlocked && (
          <div className="flex items-center justify-center gap-2 text-success font-medium text-sm">
            <Award className="h-4 w-4" />
            <span>Unlocked!</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BadgeCard;