import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Award, Clock, CheckCircle } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
  deadline: string;
  badge?: string;
  status?: 'pending' | 'submitted' | 'approved' | 'rejected';
}

interface TaskCardProps {
  task: Task;
  onSubmitProof?: (taskId: string) => void;
  showStatus?: boolean;
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy': return 'bg-success text-success-foreground';
    case 'medium': return 'bg-warning text-warning-foreground';
    case 'hard': return 'bg-destructive text-destructive-foreground';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved': return 'bg-success text-success-foreground';
    case 'submitted': return 'bg-warning text-warning-foreground';
    case 'rejected': return 'bg-destructive text-destructive-foreground';
    default: return 'bg-muted text-muted-foreground';
  }
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onSubmitProof, showStatus = false }) => {
  const deadlineDate = new Date(task.deadline);
  const isExpired = deadlineDate < new Date();
  const daysLeft = Math.ceil((deadlineDate.getTime() - new Date().getTime()) / (1000 * 3600 * 24));

  return (
    <Card className="hover:shadow-lg transition-all duration-300 animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{task.title}</CardTitle>
          <div className="flex items-center gap-2">
            <Badge className={getDifficultyColor(task.difficulty)} variant="secondary">
              {task.difficulty.toUpperCase()}
            </Badge>
            {showStatus && task.status && (
              <Badge className={getStatusColor(task.status)} variant="secondary">
                {task.status.toUpperCase()}
              </Badge>
            )}
          </div>
        </div>
        <CardDescription>{task.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Award className="h-4 w-4" />
            <span className="font-medium text-points">{task.points} points</span>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{deadlineDate.toLocaleDateString()}</span>
          </div>
        </div>

        {!isExpired && (
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-warning" />
            <span className="text-warning font-medium">
              {daysLeft > 0 ? `${daysLeft} days left` : 'Due today'}
            </span>
          </div>
        )}

        {task.badge && (
          <div className="flex items-center gap-2 p-3 bg-accent/50 rounded-lg">
            <Award className="h-5 w-5 text-badge-gold" />
            <span className="text-sm font-medium">Unlock: {task.badge}</span>
          </div>
        )}
      </CardContent>
      
      <CardFooter>
        {task.status === 'approved' ? (
          <div className="flex items-center gap-2 text-success font-medium">
            <CheckCircle className="h-4 w-4" />
            Task Completed
          </div>
        ) : task.status === 'submitted' ? (
          <Badge className="bg-warning text-warning-foreground">
            Pending Review
          </Badge>
        ) : (
          <Button 
            variant="farmer" 
            onClick={() => onSubmitProof?.(task.id)}
            disabled={isExpired}
            className="w-full"
          >
            {isExpired ? 'Task Expired' : 'Submit Proof'}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default TaskCard;