import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import TaskCard from '@/components/TaskCard';
import { Award, TrendingUp, Target, Upload, Calendar, Star } from 'lucide-react';
import dashboardBg from '@/assets/dashboard-bg.jpg';

// Mock data - in real app, this would come from Supabase
const mockTasks = [
  {
    id: '1',
    title: 'Implement Drip Irrigation',
    description: 'Set up water-efficient drip irrigation system in your vegetable garden to reduce water consumption by 30%.',
    points: 100,
    difficulty: 'medium' as const,
    deadline: '2024-12-31',
    badge: 'Water Saver 💧',
    status: 'pending' as const
  },
  {
    id: '2',
    title: 'Organic Composting Setup',
    description: 'Create a compost bin using kitchen waste and organic materials for natural fertilizer.',
    points: 75,
    difficulty: 'easy' as const,
    deadline: '2024-12-25',
    badge: 'Soil Doctor 🪴',
    status: 'submitted' as const
  },
  {
    id: '3',
    title: 'Intercropping Practice',
    description: 'Plant complementary crops together (like coconut with pepper or banana with ginger) to maximize yield.',
    points: 150,
    difficulty: 'hard' as const,
    deadline: '2025-01-15',
    badge: 'Eco Warrior 🌿',
    status: 'pending' as const
  }
];

const mockBadges = [
  { name: 'Water Saver', icon: '💧', unlocked: true },
  { name: 'Soil Doctor', icon: '🪴', unlocked: true },
  { name: 'Coconut Ninja', icon: '🥥', unlocked: false },
  { name: 'Eco Warrior', icon: '🌿', unlocked: false }
];

const FarmerDashboard: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  
  // Mock farmer data
  const farmer = {
    name: 'Revanth',
    village: 'Kumbakonam',
    points: 340,
    level: 2,
    levelProgress: 70,
    nextLevelPoints: 500,
    tasksCompleted: 8,
    badgesUnlocked: 2
  };

  const handleSubmitProof = (taskId: string) => {
    setSelectedTask(taskId);
    // In real app, this would open a file upload dialog or modal
    alert('File upload functionality would be implemented with Supabase storage');
  };

  const getLevelName = (level: number) => {
    switch (level) {
      case 1: return '🌱 Sprout';
      case 2: return '🌿 Eco Warrior';
      case 3: return '🌍 Sustainability Hero';
      default: return '🌟 Master Farmer';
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
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back, {farmer.name}! 
            </h1>
            <p className="text-white/80 text-lg">{farmer.village} Village</p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Points</CardTitle>
                <Award className="h-4 w-4 text-points" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-points">{farmer.points}</div>
                <p className="text-xs text-muted-foreground">
                  {farmer.nextLevelPoints - farmer.points} to next level
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Current Level</CardTitle>
                <Star className="h-4 w-4 text-level" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-level">
                  {getLevelName(farmer.level)}
                </div>
                <Progress value={farmer.levelProgress} className="mt-2" />
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
                <Target className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">{farmer.tasksCompleted}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Badges</CardTitle>
                <Award className="h-4 w-4 text-badge-gold" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-badge-gold">{farmer.badgesUnlocked}</div>
                <p className="text-xs text-muted-foreground">Unlocked</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Active Tasks */}
            <div className="lg:col-span-2">
              <Card className="bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Active Tasks
                  </CardTitle>
                  <CardDescription>
                    Complete these sustainable farming tasks to earn points and badges
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockTasks.map((task, index) => (
                    <div 
                      key={task.id} 
                      className="animate-fade-in" 
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <TaskCard 
                        task={task} 
                        onSubmitProof={handleSubmitProof}
                        showStatus={true}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Badges */}
              <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Your Badges
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {mockBadges.map((badge, index) => (
                      <div 
                        key={badge.name}
                        className={`flex flex-col items-center p-3 rounded-lg transition-all duration-300 ${
                          badge.unlocked 
                            ? 'bg-success/10 badge-glow' 
                            : 'bg-muted/50 opacity-60'
                        }`}
                      >
                        <div className="text-2xl mb-1">{badge.icon}</div>
                        <div className="text-xs text-center font-medium">
                          {badge.name}
                        </div>
                        {badge.unlocked && (
                          <Badge variant="secondary" className="mt-1 text-xs">
                            Unlocked
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="farmer" className="w-full justify-start">
                    <Upload className="mr-2 h-4 w-4" />
                    Submit Task Proof
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Progress
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Award className="mr-2 h-4 w-4" />
                    Browse Badges
                  </Button>
                </CardContent>
              </Card>

              {/* Progress to Next Level */}
              <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
                <CardHeader>
                  <CardTitle className="text-lg">Level Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Current: {getLevelName(farmer.level)}</span>
                      <span>{farmer.points}/{farmer.nextLevelPoints}</span>
                    </div>
                    <Progress value={farmer.levelProgress} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      {farmer.nextLevelPoints - farmer.points} points to reach {getLevelName(farmer.level + 1)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;