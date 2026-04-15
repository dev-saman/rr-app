import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ClubLogin() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!phone || phone.length !== 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast.success('OTP sent to ' + phone);
    }, 1000);
  };

  const handleVerifyOTP = async () => {
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Check if user has completed onboarding
      navigate('/club/dashboard');
      toast.success('Login successful!');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
          <span className="text-white text-2xl font-bold">RR</span>
        </div>
        <h1 className="text-heading text-2xl font-bold text-foreground">
          Riders Rally
        </h1>
        <p className="text-muted-foreground text-sm mt-2">
          Event Operations Platform
        </p>
      </div>

      {/* Form */}
      <div className="w-full max-w-sm space-y-6">
        {step === 'phone' ? (
          <>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Phone Number
              </label>
              <Input
                type="tel"
                placeholder="Enter your 10-digit number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
                disabled={loading}
              />
              <p className="text-xs text-muted-foreground mt-1">
                We'll send an OTP to verify your identity
              </p>
            </div>
            <Button
              onClick={handleSendOTP}
              disabled={loading || !phone}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending OTP...
                </>
              ) : (
                'Send OTP'
              )}
            </Button>
          </>
        ) : (
          <>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Enter OTP
              </label>
              <Input
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                maxLength={6}
                disabled={loading}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Check your SMS for the 6-digit code
              </p>
            </div>
            <Button
              onClick={handleVerifyOTP}
              disabled={loading || !otp}
              className="w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                'Verify OTP'
              )}
            </Button>
            <button
              onClick={() => {
                setStep('phone');
                setOtp('');
              }}
              className="w-full text-sm text-primary hover:underline"
            >
              Change phone number
            </button>
          </>
        )}
      </div>

      {/* Footer */}
      <p className="text-xs text-muted-foreground text-center mt-8">
        By logging in, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
}
