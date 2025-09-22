import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle, XCircle, Clock, Eye, MessageSquare, Users, Award, TrendingUp } from 'lucide-react';
import dashboardBg from '@/assets/dashboard-bg.jpg';

// Mock data for submissions
const mockSubmissions = [
  {
    id: '1',
    farmerId: 'f1',
    farmerName: 'Rajesh Kumar',
    village: 'Kumbakonam',
    taskTitle: 'Organic Composting Setup',
    taskDescription: 'Create a compost bin using kitchen waste and organic materials',
    points: 75,
    submittedAt: '2024-12-20',
    fileUrl: '/api/files/compost-setup.jpg',
    note: 'Successfully set up composting area with proper drainage and organic waste separation.',
    status: 'pending' as const
  },
  {
    id: '2',
    farmerId: 'f2',
    farmerName: 'Priya Nair',
    village: 'Alleppey',
    taskTitle: 'Drip Irrigation Implementation',
    taskDescription: 'Install water-efficient drip irrigation system',
    points: 100,
    submittedAt: '2024-12-19',
    fileUrl: '/api/files/drip-irrigation.mp4',
    note: 'Installed drip irrigation covering 0.5 acres. Water usage reduced by 40%.',
    status: 'pending' as const
  },
  {
    id: '3',
    farmerId: 'f3',
    farmerName: 'Suresh Menon',
    village: 'Kozhikode',
    taskTitle: 'Intercropping Practice',
    taskDescription: 'Plant complementary crops together for maximum yield',
    points: 150,
    submittedAt: '2024-12-18',
    fileUrl: '/api/files/intercropping.jpg',
    note: 'Successfully intercropped coconut with black pepper. Good growth observed.',
    status: 'approved' as const
  }
];

const OfficerDashboard: React.FC = () => {
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null);
  const [reviewNote, setReviewNote] = useState('');
  
  // Mock officer data
  const officer = {
    name: 'Dr. Anil Varma',
    panchayat: 'Thrissur',
    pendingReviews: 12,
    approvedToday: 8,
    totalFarmers: 45,
    monthlyTarget: 50
  };

  const handleApprove = (submissionId: string) => {
    // In real app, this would update the submission in Supabase
    alert(`Approved submission ${submissionId} with note: ${reviewNote}`);
    setReviewNote('');
    setSelectedSubmission(null);
  };

  const handleReject = (submissionId: string) => {
    if (!reviewNote.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    // In real app, this would update the submission in Supabase
    alert(`Rejected submission ${submissionId} with note: ${reviewNote}`);
    setReviewNote('');
    setSelectedSubmission(null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-destructive" />;
      default: return <Clock className="h-4 w-4 text-warning" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-success text-success-foreground';
      case 'rejected': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-warning text-warning-foreground';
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
              Officer Dashboard 🛡️
            </h1>
            <p className="text-white/80 text-lg">
              Welcome, {officer.name} - {officer.panchayat} Panchayat
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
                <Clock className="h-4 w-4 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-warning">{officer.pendingReviews}</div>
                <p className="text-xs text-muted-foreground">Awaiting your review</p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Approved Today</CardTitle>
                <CheckCircle className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">{officer.approvedToday}</div>
                <p className="text-xs text-muted-foreground">Tasks verified</p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Active Farmers</CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{officer.totalFarmers}</div>
                <p className="text-xs text-muted-foreground">In your panchayat</p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Monthly Progress</CardTitle>
                <TrendingUp className="h-4 w-4 text-level" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-level">
                  {Math.round((officer.approvedToday / officer.monthlyTarget) * 100)}%
                </div>
                <p className="text-xs text-muted-foreground">Target completion</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Pending Submissions */}
            <div className="lg:col-span-2">
              <Card className="bg-card/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5" />
                    Pending Submissions
                  </CardTitle>
                  <CardDescription>
                    Review and verify farmer task submissions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockSubmissions.map((submission, index) => (
                    <Card 
                      key={submission.id} 
                      className={`hover:shadow-lg transition-all duration-300 animate-fade-in ${
                        selectedSubmission === submission.id ? 'ring-2 ring-primary' : ''
                      }`}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-lg">{submission.taskTitle}</CardTitle>
                            <CardDescription>
                              by {submission.farmerName} - {submission.village}
                            </CardDescription>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(submission.status)} variant="secondary">
                              {getStatusIcon(submission.status)}
                              {submission.status.toUpperCase()}
                            </Badge>
                            <Badge variant="outline">
                              <Award className="h-3 w-3 mr-1" />
                              {submission.points} pts
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-3">
                          {submission.taskDescription}
                        </p>
                        
                        <div className="bg-muted/50 p-3 rounded-lg mb-4">
                          <p className="text-sm">
                            <strong>Farmer's Note:</strong> {submission.note}
                          </p>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                          <span>Submitted: {new Date(submission.submittedAt).toLocaleDateString()}</span>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Proof
                          </Button>
                        </div>
                        
                        {submission.status === 'pending' && (
                          <div className="space-y-3">
                            {selectedSubmission === submission.id && (
                              <Textarea
                                placeholder="Add your review notes (required for rejection)..."
                                value={reviewNote}
                                onChange={(e) => setReviewNote(e.target.value)}
                                className="min-h-20"
                              />
                            )}
                            
                            <div className="flex gap-2">
                              {selectedSubmission === submission.id ? (
                                <>
                                  <Button 
                                    variant="success" 
                                    size="sm"
                                    onClick={() => handleApprove(submission.id)}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Approve
                                  </Button>
                                  <Button 
                                    variant="destructive" 
                                    size="sm"
                                    onClick={() => handleReject(submission.id)}
                                  >
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Reject
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => {
                                      setSelectedSubmission(null);
                                      setReviewNote('');
                                    }}
                                  >
                                    Cancel
                                  </Button>
                                </>
                              ) : (
                                <Button 
                                  variant="officer" 
                                  size="sm"
                                  onClick={() => setSelectedSubmission(submission.id)}
                                >
                                  <MessageSquare className="h-4 w-4 mr-2" />
                                  Review
                                </Button>
                              )}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Officer Actions & Stats */}
            <div className="space-y-6">
              <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="officer" className="w-full justify-start">
                    <Eye className="mr-2 h-4 w-4" />
                    Review Pending ({officer.pendingReviews})
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4" />
                    Manage Farmers
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Analytics
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 p-2 bg-success/10 rounded">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <span>Approved Suresh's intercropping task</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-warning/10 rounded">
                      <Clock className="h-4 w-4 text-warning" />
                      <span>2 new submissions pending</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-primary/10 rounded">
                      <Users className="h-4 w-4 text-primary" />
                      <span>3 new farmers registered</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
                <CardHeader>
                  <CardTitle>Panchayat Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">This Month</span>
                      <Badge variant="secondary">{officer.approvedToday} approved</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Total Farmers</span>
                      <Badge variant="outline">{officer.totalFarmers} active</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Avg Response Time</span>
                      <Badge variant="outline">1.2 days</Badge>
                    </div>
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

export default OfficerDashboard;