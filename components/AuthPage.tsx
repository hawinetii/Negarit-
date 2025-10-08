import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import * as api from '../lib/api'
import { Badge } from './ui/badge';
import { ArrowLeft, Shield, Phone, MapPin, User, Lock, Eye, EyeOff, Globe, MessageSquare, Clock } from 'lucide-react';
import { User as UserType } from '../App';

interface AuthPageProps {
  onAuthSuccess: (user: UserType) => void;
  onBackToHome: () => void;
}

export function AuthPage({ onAuthSuccess, onBackToHome }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '', 
    location: '',
    password: '',
    confirmPassword: '',
    language: 'en'
  });

  // Using lib/api for persistent demo users (localStorage) and easy backend swap

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAuth = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise((r) => setTimeout(r, 600));

    if (isLogin) {
      const identifier = formData.phone || formData.email
      const existingUser = await api.findUserByPhoneOrEmail(identifier)
      if (existingUser) setShowOTP(true)
      else alert('User not found. Please register first.')
    } else {
      setShowOTP(true)
    }

    setIsLoading(false)
  };

  const handleOTPVerification = async () => {
    setIsLoading(true);
    
    // Simulate OTP verification
    await new Promise((r) => setTimeout(r, 600));

    if (isLogin) {
      const identifier = formData.phone || formData.email
      const existingUser = await api.loginUser(identifier)
      if (existingUser) onAuthSuccess(existingUser as any)
      else alert('User not found after verification')
    } else {
      const newUser = await api.registerUser({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        role: 'citizen',
        status: 'pending'
      })
      onAuthSuccess(newUser as any)
    }

    setIsLoading(false)
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    // Simulate resending OTP
    await new Promise(resolve => setTimeout(resolve, 500));
    alert('OTP sent to your phone number');
    setIsLoading(false);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleAuth()
  }

  const handleOTPSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleOTPVerification()
  }

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={onBackToHome}
          className="mb-4 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        {/* Main Auth Card */}
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <CardTitle className="text-2xl">
              {isLogin ? 'Welcome Back' : 'Join Negarit'}
            </CardTitle>
            <CardDescription>
              {isLogin ? 'Sign in to your account' : 'Create your account and help protect your community'}
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleAuthSubmit}>
          <CardContent className="space-y-4">
            {!isLogin && (
              <div>
                <label className="flex items-center text-sm font-medium mb-2">
                  <User className="w-4 h-4 mr-2" />
                  Full Name
                </label>
                <Input 
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>
            )}
            
            <div>
              <label className="flex items-center text-sm font-medium mb-2">
                <Phone className="w-4 h-4 mr-2" />
                Phone Number
              </label>
              <Input 
                placeholder="+251 9xx xxx xxx"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
              />
            </div>

            {/* Email (optional) */}
            <div>
              <label className="flex items-center text-sm font-medium mb-2">
                <MessageSquare className="w-4 h-4 mr-2" />
                Email Address
              </label>
              <Input
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </div>

            {!isLogin && (
              <div>
                <label className="flex items-center text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  Location
                </label>
                <Input 
                  placeholder="City, Region"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
              </div>
            )}

            {!isLogin && (
              <div>
                <label className="flex items-center text-sm font-medium mb-2">
                  <Globe className="w-4 h-4 mr-2" />
                  Preferred Language
                </label>
                <select 
                  className="w-full p-3 border rounded-lg"
                  value={formData.language}
                  onChange={(e) => handleInputChange('language', e.target.value)}
                >
                  <option value="en">🇬🇧 English</option>
                  <option value="am">🇪🇹 አማርኛ (Amharic)</option>
                  <option value="or">🇪🇹 Afaan Oromoo (Oromo)</option>
                  <option value="ti">🇪🇹 ትግርኛ (Tigrinya)</option>
                </select>
              </div>
            )}
            
            <div>
                <label className="flex items-center text-sm font-medium mb-2">
                <Lock className="w-4 h-4 mr-2" />
                Password
              </label>
              <div className="relative">
                <Input 
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <Input 
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                />
              </div>
            )}

            {/* Role assignment notices removed per user request */}
            
            <Button 
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700" 
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
            </Button>
            
            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                {isLogin ? "Don't have an account? Register" : "Already have an account? Sign In"}
              </button>
            </div>
          </CardContent>
          </form>
        </Card>

        {/* OTP Verification Screen */}
        {showOTP && (
          <form onSubmit={handleOTPSubmit}>
          <Card className="mt-6 shadow-lg border-2 border-blue-200">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl">Verify Your Phone Number</CardTitle>
              <CardDescription>
                We've sent a 6-digit code to {formData.phone}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-center">Enter Verification Code</label>
                <div className="flex justify-center gap-2">
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <Input
                      key={index}
                      type="text"
                      maxLength={1}
                      className="w-12 h-12 text-center text-xl font-bold border-2 focus:border-blue-500"
                      value={otpCode[index] || ''}
                      onChange={(e) => {
                        const newOtp = otpCode.split('');
                        newOtp[index] = e.target.value;
                        setOtpCode(newOtp.join(''));
                        
                        // Auto-focus next input
                        if (e.target.value && index < 5) {
                          const nextInput = e.target.parentElement?.children[index + 1] as HTMLInputElement;
                          nextInput?.focus();
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-4">
                  Didn't receive the code? 
                  <button 
                    onClick={handleResendOTP}
                    className="text-blue-600 hover:text-blue-700 font-medium ml-1"
                    disabled={isLoading}
                  >
                    Resend OTP
                  </button>
                </p>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700" 
                  disabled={isLoading || otpCode.length !== 6}
                >
                  {isLoading ? 'Verifying...' : 'Verify & Continue'}
                </Button>
                <Button 
                  type="button"
                  variant="outline" 
                  onClick={() => setShowOTP(false)}
                  disabled={isLoading}
                >
                  Back
                </Button>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center text-blue-700 text-sm">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>Code expires in 5 minutes</span>
                </div>
              </div>
            </CardContent>
          </Card>
          </form>
        )}

        {/* Notices removed per user request */}

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>By creating an account, you agree to help protect your community</p>
          <p>and follow our emergency response guidelines.</p>
        </div>
      </div>
    </div>
  );
}