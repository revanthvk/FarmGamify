import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Users, Award, Clock, MapPin, Trophy, Star, CheckCircle } from 'lucide-react';
import dashboardBg from '@/assets/dashboard-bg.jpg';

// Mock events data
const mockEvents = [
  {
    id: '1',
    title: 'December Soil Health Assessment Challenge',
    description: 'Test your knowledge of soil composition, pH levels, and organic matter content. Winners receive bonus points and special recognition.',
    type: 'quiz',
    date: '2025-12-28',
    time: '10:00 AM',
    duration: '2 hours',
    location: 'Thrissur Panchayat Office',
    panchayat: 'Thrissur',
    maxParticipants: 50,
    registeredCount: 32,
    rewards: ['150 bonus points', 'Soil Expert badge', 'Certificate of excellence'],
    status: 'upcoming',
    difficulty: 'medium',
    registered: false
  },
  {
    id: '2',
    title: 'Crop Disease Identification Workshop',
    description: 'Hands-on practical session to identify common crop diseases in Kerala. Learn to diagnose and treat plant ailments naturally.',
    type: 'practical',
    date: '2025-01-05',
    time: '9:00 AM',
    duration: '4 hours',
    location: 'Kollam Agricultural Center',
    panchayat: 'Kollam',
    maxParticipants: 30,
    registeredCount: 18,
    rewards: ['200 bonus points', 'Plant Doctor badge', 'Disease identification guide'],
    status: 'upcoming',
    difficulty: 'hard',
    registered: true
  },
  {
    id: '3',
    title: 'Organic Farming Best Practices Quiz',
    description: 'Monthly quiz covering composting, natural fertilizers, and chemical-free farming techniques specific to Kerala\'s climate.',
    type: 'quiz',
    date: '2025-11-15',
    time: '2:00 PM',
    duration: '1 hour',
    location: 'Online Event',
    panchayat: 'All Kerala',
    maxParticipants: 200,
    registeredCount: 156,
    rewards: ['100 bonus points', 'Organic Guru badge'],
    status: 'completed',
    difficulty: 'easy',
    registered: true,
    result: 'winner'
  },
  {
    id: '4',
    title: 'Water Conservation Innovation Challenge',
    description: 'Present your innovative water-saving techniques. Best solutions will be showcased across Kerala and earn recognition.',
    type: 'competition',
    date: '2025-01-12',
    time: '11:00 AM',
    duration: '6 hours',
    location: 'Kochi Convention Center',
    panchayat: 'Ernakulam',
    maxParticipants: 25,
    registeredCount: 8,
    rewards: ['500 bonus points', 'Innovation Leader badge', '₹10,000 prize', 'Government recognition'],
    status: 'upcoming',
    difficulty: 'hard',
    registered: false
  },
  {
    id: '5',
    title: 'Traditional Kerala Farming Heritage Quiz',
    description: 'Celebrate our agricultural heritage with questions about traditional farming methods, native crops, and cultural practices.',
    type: 'quiz',
    date: '2025-11-20',
    time: '3:00 PM',
    duration: '90 minutes',
    location: 'Wayanad Community Hall',
    panchayat: 'Wayanad',
    maxParticipants: 75,
    registeredCount: 75,
    rewards: ['120 bonus points', 'Heritage Keeper badge'],
    status: 'completed',
    difficulty: 'medium',
    registered: false,
    result: 'participated'
  }
];

const Events: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('upcoming');
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  const getEventsByStatus = (status: string) => {
    return mockEvents.filter(event => event.status === status);
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'quiz': return '';
      case 'practical': return '';
      case 'competition': return '';
      default: return '';
    }
  };

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'quiz': return 'bg-primary text-primary-foreground';
      case 'practical': return 'bg-success text-success-foreground';
      case 'competition': return 'bg-badge-gold text-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-success text-success-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'hard': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const handleRegister = (eventId: string) => {
    // In real app, this would register the farmer for the event in Supabase
    alert(`Registration successful for event ${eventId}!`);
  };

  const handleUnregister = (eventId: string) => {
    // In real app, this would remove the registration from Supabase
    alert(`Unregistered from event ${eventId}`);
  };

  const isEventFull = (event: typeof mockEvents[0]) => {
    return event.registeredCount >= event.maxParticipants;
  };

  const isEventSoon = (dateString: string) => {
    const eventDate = new Date(dateString);
    const now = new Date();
    const diffTime = eventDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3 && diffDays > 0;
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
              <Calendar className="h-10 w-10 text-accent animate-bounce-gentle" />
              Panchayat Events
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Join monthly quizzes, workshops, and competitions to enhance your farming knowledge and win rewards
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
                <Calendar className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">
                  {getEventsByStatus('upcoming').length}
                </div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Registered</CardTitle>
                <CheckCircle className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">
                  {mockEvents.filter(e => e.registered).length}
                </div>
                <p className="text-xs text-muted-foreground">Events joined</p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Events Won</CardTitle>
                <Trophy className="h-4 w-4 text-badge-gold" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-badge-gold">
                  {mockEvents.filter(e => e.result === 'winner').length}
                </div>
                <p className="text-xs text-muted-foreground">Victories</p>
              </CardContent>
            </Card>

            <Card className="bg-card/90 backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Bonus Points</CardTitle>
                <Award className="h-4 w-4 text-points" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-points">850</div>
                <p className="text-xs text-muted-foreground">From events</p>
              </CardContent>
            </Card>
          </div>

          {/* Events Tabs */}
          <Card className="bg-card/90 backdrop-blur-sm animate-fade-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Community Events
              </CardTitle>
              <CardDescription>
                Participate in panchayat-level farming events and competitions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedTab} onValueChange={setSelectedTab}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
                  <TabsTrigger value="completed">Past Events</TabsTrigger>
                  <TabsTrigger value="registered">My Registrations</TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming" className="mt-6">
                  <div className="space-y-6">
                    {getEventsByStatus('upcoming').map((event, index) => (
                      <Card 
                        key={event.id}
                        className={`hover:shadow-lg transition-all duration-300 animate-fade-in ${
                          isEventSoon(event.date) ? 'border-warning border-2' : ''
                        }`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-3xl">{getEventTypeIcon(event.type)}</div>
                              <div>
                                <CardTitle className="text-xl">{event.title}</CardTitle>
                                <CardDescription>{event.description}</CardDescription>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={getEventTypeColor(event.type)} variant="secondary">
                                {event.type.toUpperCase()}
                              </Badge>
                              <Badge className={getDifficultyColor(event.difficulty)} variant="secondary">
                                {event.difficulty.toUpperCase()}
                              </Badge>
                              {isEventSoon(event.date) && (
                                <Badge className="bg-warning text-warning-foreground animate-pulse">
                                  SOON
                                </Badge>
                              )}
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="space-y-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-sm">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>Duration: {event.duration}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>{event.location}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Users className="h-4 w-4 text-muted-foreground" />
                                <span>{event.registeredCount}/{event.maxParticipants} participants</span>
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <h4 className="font-semibold text-sm">Rewards:</h4>
                              <div className="space-y-1">
                                {event.rewards.map((reward, idx) => (
                                  <div key={idx} className="flex items-center gap-2 text-sm">
                                    <Star className="h-3 w-3 text-badge-gold" />
                                    <span>{reward}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between pt-4">
                            <Badge variant="outline" className="text-xs">
                              {event.panchayat} Panchayat
                            </Badge>
                            
                            {event.registered ? (
                              <Button 
                                variant="destructive" 
                                size="sm"
                                onClick={() => handleUnregister(event.id)}
                              >
                                Unregister
                              </Button>
                            ) : isEventFull(event) ? (
                              <Button variant="outline" size="sm" disabled>
                                Event Full
                              </Button>
                            ) : (
                              <Button 
                                variant="farmer" 
                                size="sm"
                                onClick={() => handleRegister(event.id)}
                              >
                                Register Now
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="completed" className="mt-6">
                  <div className="space-y-6">
                    {getEventsByStatus('completed').map((event, index) => (
                      <Card 
                        key={event.id}
                        className="hover:shadow-lg transition-all duration-300 animate-fade-in opacity-80"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-3xl grayscale">{getEventTypeIcon(event.type)}</div>
                              <div>
                                <CardTitle className="text-xl">{event.title}</CardTitle>
                                <CardDescription>{event.description}</CardDescription>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className="bg-muted text-muted-foreground" variant="secondary">
                                COMPLETED
                              </Badge>
                              {event.result === 'winner' && (
                                <Badge className="bg-badge-gold text-foreground">
                                  <Trophy className="h-3 w-3 mr-1" />
                                  WINNER
                                </Badge>
                              )}
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                              Completed on {new Date(event.date).toLocaleDateString()} • {event.location}
                            </div>
                            {event.result && (
                              <Badge variant="outline">
                                Result: {event.result}
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="registered" className="mt-6">
                  <div className="space-y-6">
                    {mockEvents.filter(e => e.registered).map((event, index) => (
                      <Card 
                        key={event.id}
                        className="hover:shadow-lg transition-all duration-300 animate-fade-in border-primary/30"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-3xl">{getEventTypeIcon(event.type)}</div>
                              <div>
                                <CardTitle className="text-xl">{event.title}</CardTitle>
                                <CardDescription>{event.description}</CardDescription>
                              </div>
                            </div>
                            <Badge className="bg-primary text-primary-foreground">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              REGISTERED
                            </Badge>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className="text-sm">
                              {event.status === 'upcoming' ? (
                                <>
                                  <span className="font-medium">Upcoming:</span> {new Date(event.date).toLocaleDateString()} at {event.time}
                                </>
                              ) : (
                                <>
                                  <span className="font-medium">Completed:</span> {new Date(event.date).toLocaleDateString()}
                                </>
                              )}
                            </div>
                            {event.status === 'upcoming' && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleUnregister(event.id)}
                              >
                                Unregister
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <Card className="bg-primary/10 border-primary/30 mt-8 animate-fade-in">
            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold hero-text mb-4">Ready to Showcase Your Skills?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Join our monthly events to test your knowledge, learn new techniques, and win exciting rewards. 
                  Connect with fellow farmers and celebrate sustainable agriculture!
                </p>
                <Button variant="hero" size="lg">
                  <Calendar className="mr-2 h-5 w-5" />
                  Browse All Events
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Events;