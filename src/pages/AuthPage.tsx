import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sprout, Shield, ArrowLeft } from 'lucide-react';
import axios from 'axios';
import authBg from '../assets/auth-bg.jpg';
import keralaLogo from '../assets/kerala-logo.jpg';


interface AuthPageProps {
  onLogin: (user: { type: 'farmer' | 'officer'; name: string }) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultUserType = (searchParams.get('type') as 'farmer' | 'officer') || 'farmer';

  const [userType, setUserType] = useState<'farmer' | 'officer'>(defaultUserType);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    village: '',
    panchayat: '',
    email: '',
    password: '',
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userName =
      `${formData.firstName} ${formData.lastName}`.trim() ||
      `${userType === 'farmer' ? 'Farmer' : 'Officer'} Demo`;

    onLogin({ type: userType, name: userName });
    navigate(userType === 'farmer' ? '/farmer-dashboard' : '/officer-dashboard');
  };

  const sendOtp = async () => {
    try {
      const phoneOrEmail = formData.email || formData.phone;
      if (!phoneOrEmail) return alert("Enter phone number or email");
      await axios.post("http://localhost:5000/api/send-otp", { phone: phoneOrEmail });
      setOtpSent(true);
      alert("OTP sent successfully (check backend console)");
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const phoneOrEmail = formData.email || formData.phone;
      const res = await axios.post("http://localhost:5000/api/verify-otp", { phone: phoneOrEmail, otp });
      alert(res.data.message);
      onLogin({ type: userType, name: `${formData.firstName} ${formData.lastName}`.trim() || (userType === 'farmer' ? 'Farmer Demo' : 'Officer Demo') });
      navigate(userType === 'farmer' ? '/farmer-dashboard' : '/officer-dashboard');
    } catch (err) {
      console.error(err);
      alert("Invalid OTP");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-4"
      style={{ backgroundImage: `url(${authBg})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 w-full max-w-md">
        <Link to="/" className="inline-flex items-center text-white mb-6 hover:text-accent transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <Card className="backdrop-blur-sm bg-card/90 shadow-2xl animate-fade-in">
          <CardHeader className="text-center space-y-4">
            <div className="flex flex-col items-center">
              <img
                src={keralaLogo}
                alt="Kerala Government Logo"
                className="h-16 w-16 object-contain mb-1"
              />
              <span className="text-xs text-muted-foreground mb-2">Govt of Kerala</span>
            </div>
            <CardTitle className="text-2xl hero-text">Welcome to FarmGamify</CardTitle>
            <CardDescription>
              {isLogin ? 'Sign in to your account' : 'Create your account to get started'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <Tabs value={userType} onValueChange={(value) => setUserType(value as 'farmer' | 'officer')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="farmer" className="flex items-center gap-2">
                  <Sprout className="h-4 w-4" />
                  Farmer
                </TabsTrigger>
                <TabsTrigger value="officer" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Officer
                </TabsTrigger>
              </TabsList>

              {/* Farmer Form */}
              <TabsContent value="farmer" className="mt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {!isLogin && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="farmer-firstName">First Name</Label>
                          <Input
                            id="farmer-firstName"
                            placeholder="First Name"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="farmer-lastName">Last Name</Label>
                          <Input
                            id="farmer-lastName"
                            placeholder="Last Name"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="farmer-village">Village</Label>
                        <Input
                          id="farmer-village"
                          placeholder="Enter your village"
                          value={formData.village}
                          onChange={(e) => handleInputChange('village', e.target.value)}
                          required
                        />
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="farmer-identifier">Email or Phone</Label>
                    <Input
                      id="farmer-identifier"
                      placeholder="Enter your email or phone"
                      value={formData.email || formData.phone}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="farmer-password">Password</Label>
                    <Input
                      id="farmer-password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      required
                    />
                  </div>

                  {isLogin && (
                    <div className="space-y-2">
                      <Button type="button" onClick={sendOtp} className="w-full">
                        Get OTP
                      </Button>

                      {otpSent && (
                        <>
                          <Input
                            type="text"
                            placeholder="Enter OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                          />
                          <Button type="button" onClick={verifyOtp} className="w-full">
                            Verify OTP
                          </Button>
                        </>
                      )}
                    </div>
                  )}

                  <Button type="submit" variant="farmer" className="w-full">
                    {isLogin ? 'Sign In as Farmer' : 'Create Farmer Account'}
                  </Button>
                </form>
              </TabsContent>

              {/* Officer Form */}
              <TabsContent value="officer" className="mt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {!isLogin && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="officer-firstName">First Name</Label>
                          <Input
                            id="officer-firstName"
                            placeholder="First Name"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="officer-lastName">Last Name</Label>
                          <Input
                            id="officer-lastName"
                            placeholder="Last Name"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="officer-panchayat">Panchayat</Label>
                        <Input
                          id="officer-panchayat"
                          placeholder="Enter your panchayat"
                          value={formData.panchayat}
                          onChange={(e) => handleInputChange('panchayat', e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="officer-email">Email</Label>
                        <Input
                          id="officer-email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                        />
                      </div>
                    </>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="officer-identifier">Email or Phone</Label>
                    <Input
                      id="officer-identifier"
                      placeholder="Enter your email or phone"
                      value={formData.email || formData.phone}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="officer-password">Password</Label>
                    <Input
                      id="officer-password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      required
                    />
                  </div>

                  {isLogin && (
                    <div className="space-y-2">
                      <Button type="button" onClick={sendOtp} className="w-full">
                        Get OTP
                      </Button>

                      {otpSent && (
                        <>
                          <Input
                            type="text"
                            placeholder="Enter OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                          />
                          <Button type="button" onClick={verifyOtp} className="w-full">
                            Verify OTP
                          </Button>
                        </>
                      )}
                    </div>
                  )}

                  <Button type="submit" variant="officer" className="w-full">
                    {isLogin ? 'Sign In as Officer' : 'Create Officer Account'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>

            <div className="text-center text-xs text-muted-foreground">
              By continuing, you agree to our sustainable farming practices and community guidelines.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthPage;
