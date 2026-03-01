'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bike, Phone, ArrowRight, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AuthPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = () => {
    if (phone.length !== 10) { toast.error('Enter valid 10-digit number'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
      toast.success('OTP sent! Use 1234 for demo');
    }, 1500);
  };

  const handleVerify = () => {
    if (otp !== '1234') { toast.error('Invalid OTP. Use 1234 for demo'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Welcome back! 🎉');
      router.push('/');
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-rapido-dark flex flex-col items-center justify-center px-6">
      {/* Logo */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-rapido-orange rounded-3xl flex items-center justify-center mx-auto mb-4 orange-glow">
          <Bike size={40} className="text-white" />
        </div>
        <h1 className="font-display text-5xl text-white tracking-widest">RAPIDO</h1>
        <p className="text-rapido-muted mt-2">India's fastest ride</p>
      </div>

      {/* Form */}
      <div className="w-full max-w-sm glass border border-rapido-border rounded-3xl p-6">
        {step === 'phone' ? (
          <>
            <h2 className="text-white font-bold text-xl mb-1">Enter your mobile</h2>
            <p className="text-rapido-muted text-sm mb-6">We'll send you a verification code</p>
            <div className="flex items-center gap-3 bg-rapido-card border border-rapido-border rounded-xl px-4 py-3 mb-4">
              <span className="text-rapido-muted text-sm">🇮🇳 +91</span>
              <div className="w-px h-5 bg-rapido-border" />
              <input
                type="tel"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                className="flex-1 bg-transparent text-white outline-none text-sm"
              />
            </div>
            <button
              onClick={handleSendOtp}
              disabled={loading || phone.length !== 10}
              className="w-full py-4 bg-rapido-orange rounded-xl text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 orange-glow hover:bg-orange-500 transition-all"
            >
              {loading ? 'Sending...' : (<>Send OTP <ArrowRight size={18} /></>)}
            </button>
          </>
        ) : (
          <>
            <h2 className="text-white font-bold text-xl mb-1">Enter OTP</h2>
            <p className="text-rapido-muted text-sm mb-6">Sent to +91 {phone} · <button onClick={() => setStep('phone')} className="text-rapido-orange">Change</button></p>
            <input
              type="tel"
              maxLength={4}
              placeholder="4-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              className="w-full bg-rapido-card border border-rapido-border rounded-xl px-4 py-3 text-white text-center text-2xl tracking-[1rem] outline-none focus:border-rapido-orange transition-colors mb-4"
            />
            <button
              onClick={handleVerify}
              disabled={loading || otp.length !== 4}
              className="w-full py-4 bg-rapido-orange rounded-xl text-white font-bold disabled:opacity-50 orange-glow hover:bg-orange-500 transition-all"
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>
            <button className="w-full text-rapido-muted text-sm mt-3 text-center hover:text-white transition-colors">
              Resend OTP in 30s
            </button>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 mt-6 text-rapido-muted text-xs">
        <Shield size={12} />
        <span>Your data is safe and encrypted</span>
      </div>

      <p className="text-rapido-muted text-xs mt-4 text-center">
        By continuing, you agree to our{' '}
        <span className="text-rapido-orange">Terms of Service</span> &{' '}
        <span className="text-rapido-orange">Privacy Policy</span>
      </p>

      {/* Driver link */}
      <div className="mt-8">
        <a href="/driver" className="text-rapido-orange text-sm font-medium hover:underline">
          🏍️ Are you a driver? Login here →
        </a>
      </div>
    </main>
  );
}
