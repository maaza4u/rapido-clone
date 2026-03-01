'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Star, Phone, MessageSquare, Shield, ChevronDown } from 'lucide-react';
import Navbar from '@/components/Navbar';
import MapView from '@/components/MapView';
import { useAppStore } from '@/lib/store';
import { RIDE_TYPES, MOCK_DRIVERS, calculateFare, formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

type BookingStep = 'selectRide' | 'searching' | 'driverFound' | 'riding';

export default function BookingPage() {
  const router = useRouter();
  const { pickup, drop, selectedRideType, setRideType, user, startRide, completeRide, rideStatus, setRideStatus } = useAppStore();
  const [step, setStep] = useState<BookingStep>('selectRide');
  const [searchProgress, setSearchProgress] = useState(0);
  const [selectedDriver, setSelectedDriver] = useState(MOCK_DRIVERS[0]);
  const [rideProgress, setRideProgress] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'wallet'>('cash');

  const rideType = RIDE_TYPES.find(r => r.id === selectedRideType)!;
  const fare = calculateFare(selectedRideType, 6.2, 18);

  useEffect(() => {
    if (!pickup || !drop) {
      router.push('/');
    }
  }, [pickup, drop, router]);

  const handleBookNow = () => {
    setStep('searching');
    setRideStatus('searching');
    let progress = 0;
    const interval = setInterval(() => {
      progress += 3;
      setSearchProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        const driver = MOCK_DRIVERS[Math.floor(Math.random() * MOCK_DRIVERS.length)];
        setSelectedDriver(driver);
        setStep('driverFound');
        setRideStatus('found');
        toast.success(`${driver.name} is on the way!`);
      }
    }, 80);
  };

  const handleStartRide = () => {
    if (!pickup || !drop) return;
    setStep('riding');
    setRideStatus('riding');
    startRide({
      id: `r${Date.now()}`,
      pickup, drop,
      driver: selectedDriver,
      fare, distance: '6.2 km', duration: '18 min',
      rideType: selectedRideType,
      status: 'riding',
      timestamp: new Date(),
    });

    let progress = 0;
    const interval = setInterval(() => {
      progress += 1;
      setRideProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        completeRide();
        router.push('/history?completed=1');
        toast.success('Ride completed! Have a great day 🎉');
      }
    }, 300);
  };

  if (!pickup || !drop) return null;

  return (
    <main className="min-h-screen bg-rapido-dark pb-20 pt-14">
      <Navbar />

      {/* Map */}
      <div className="relative">
        <MapView showDriver={step !== 'selectRide'} className="h-52" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-rapido-dark" />
        <button
          onClick={() => router.push('/')}
          className="absolute top-4 left-4 w-9 h-9 glass rounded-full flex items-center justify-center border border-rapido-border"
        >
          <ArrowLeft size={18} className="text-white" />
        </button>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        {/* Route Summary */}
        <div className="glass border border-rapido-border rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex flex-col items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-rapido-orange" />
              <div className="w-0.5 h-8 bg-rapido-border" />
              <div className="w-2.5 h-2.5 rounded-full bg-rapido-yellow" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-medium">{pickup?.name}</p>
              <p className="text-rapido-muted text-xs mt-1 mb-1">{pickup?.address}</p>
              <p className="text-white text-sm font-medium">{drop?.name}</p>
              <p className="text-rapido-muted text-xs mt-1">{drop?.address}</p>
            </div>
          </div>
          <div className="flex gap-4 pt-2 border-t border-rapido-border">
            <span className="text-rapido-muted text-xs">📍 6.2 km</span>
            <span className="text-rapido-muted text-xs">⏱ ~18 min</span>
          </div>
        </div>

        {/* Step: Select Ride */}
        {step === 'selectRide' && (
          <>
            <h2 className="text-white font-semibold mb-3">Choose your ride</h2>
            <div className="space-y-3 mb-4">
              {RIDE_TYPES.map((type) => {
                const rideFare = calculateFare(type.id, 6.2, 18);
                const active = selectedRideType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => setRideType(type.id)}
                    className={cn(
                      'w-full glass border rounded-xl p-4 flex items-center gap-4 transition-all duration-200',
                      active ? 'border-rapido-orange bg-rapido-orange/5' : 'border-rapido-border hover:border-white/20'
                    )}
                  >
                    <span className="text-3xl">{type.icon}</span>
                    <div className="flex-1 text-left">
                      <p className="text-white font-semibold">{type.label}</p>
                      <p className="text-rapido-muted text-xs">{type.description} • 2-3 min away</p>
                    </div>
                    <div className="text-right">
                      <p className={cn('font-bold text-lg', active ? 'text-rapido-orange' : 'text-white')}>
                        {formatCurrency(rideFare)}
                      </p>
                      <p className="text-rapido-muted text-xs">est. fare</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Payment Method */}
            <div className="glass border border-rapido-border rounded-xl p-4 mb-4">
              <p className="text-rapido-muted text-xs mb-3 font-medium uppercase tracking-wide">Payment Method</p>
              <div className="flex gap-3">
                {(['cash', 'wallet'] as const).map((method) => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={cn(
                      'flex-1 py-2.5 rounded-lg text-sm font-medium transition-all border',
                      paymentMethod === method
                        ? 'bg-rapido-orange border-rapido-orange text-white'
                        : 'border-rapido-border text-rapido-muted hover:border-white/20'
                    )}
                  >
                    {method === 'cash' ? '💵 Cash' : '👛 Wallet'}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleBookNow}
              className="w-full py-4 bg-rapido-orange rounded-2xl text-white font-bold text-base orange-glow hover:bg-orange-500 transition-all"
            >
              Book {rideType.label} · {formatCurrency(fare)}
            </button>
          </>
        )}

        {/* Step: Searching */}
        {step === 'searching' && (
          <div className="text-center py-8">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-rapido-orange/20 ping-orange" />
              <div className="absolute inset-2 rounded-full border-2 border-rapido-orange/40" style={{ animationDelay: '0.5s' }} />
              <div className="w-24 h-24 rounded-full bg-rapido-orange/10 border-2 border-rapido-orange flex items-center justify-center">
                <span className="text-4xl bike-animate">🏍️</span>
              </div>
            </div>
            <h2 className="text-white text-xl font-bold mb-2">Finding your ride...</h2>
            <p className="text-rapido-muted text-sm mb-6">Connecting with nearby drivers</p>
            <div className="w-full h-2 bg-rapido-card rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rapido-orange to-rapido-yellow rounded-full transition-all duration-100"
                style={{ width: `${searchProgress}%` }}
              />
            </div>
            <p className="text-rapido-muted text-xs mt-2">{searchProgress}% searching...</p>
          </div>
        )}

        {/* Step: Driver Found */}
        {step === 'driverFound' && (
          <div className="fade-slide-in">
            <div className="glass border border-rapido-orange/30 rounded-2xl p-4 mb-4 bg-rapido-orange/5">
              <p className="text-rapido-orange text-xs font-medium mb-3 uppercase tracking-wide">🎉 Driver Found!</p>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={selectedDriver.photo}
                    alt={selectedDriver.name}
                    className="w-16 h-16 rounded-full border-2 border-rapido-orange"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-rapido-dark" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-lg">{selectedDriver.name}</p>
                  <p className="text-rapido-muted text-sm">{selectedDriver.vehicle}</p>
                  <p className="text-rapido-muted text-sm font-mono">{selectedDriver.plate}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end mb-1">
                    <Star size={14} className="text-rapido-yellow fill-rapido-yellow" />
                    <span className="text-white font-bold">{selectedDriver.rating}</span>
                  </div>
                  <p className="text-rapido-orange text-xs">{selectedDriver.eta} away</p>
                </div>
              </div>
            </div>

            {/* Fare */}
            <div className="glass border border-rapido-border rounded-xl p-4 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-rapido-muted text-sm">Total Fare</span>
                <span className="text-white font-bold text-xl">{formatCurrency(fare)}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-rapido-muted text-sm">Payment</span>
                <span className="text-rapido-orange text-sm font-medium capitalize">{paymentMethod}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-4">
              <button className="flex-1 glass border border-rapido-border rounded-xl py-3 flex items-center justify-center gap-2 text-white text-sm">
                <Phone size={16} className="text-rapido-orange" /> Call
              </button>
              <button className="flex-1 glass border border-rapido-border rounded-xl py-3 flex items-center justify-center gap-2 text-white text-sm">
                <MessageSquare size={16} className="text-rapido-orange" /> Chat
              </button>
              <button className="flex-1 glass border border-rapido-border rounded-xl py-3 flex items-center justify-center gap-2 text-white text-sm">
                <Shield size={16} className="text-rapido-orange" /> SOS
              </button>
            </div>

            <button
              onClick={handleStartRide}
              className="w-full py-4 bg-rapido-orange rounded-2xl text-white font-bold orange-glow hover:bg-orange-500 transition-all"
            >
              Start Ride 🚀
            </button>
          </div>
        )}

        {/* Step: Riding */}
        {step === 'riding' && (
          <div className="fade-slide-in">
            <div className="glass border border-rapido-border rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-rapido-muted text-xs">Riding with</p>
                  <p className="text-white font-bold">{selectedDriver.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-rapido-muted text-xs">ETA</p>
                  <p className="text-rapido-orange font-bold">{Math.ceil((100 - rideProgress) * 0.18)} min</p>
                </div>
              </div>

              <div className="w-full h-3 bg-rapido-card rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-rapido-orange to-rapido-yellow rounded-full transition-all duration-300"
                  style={{ width: `${rideProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-rapido-muted">
                <span>📍 {pickup?.name}</span>
                <span>{rideProgress}%</span>
                <span>🏁 {drop?.name}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 glass border border-rapido-border rounded-xl py-3 flex items-center justify-center gap-2 text-white text-sm">
                <Phone size={16} className="text-rapido-orange" /> Call Driver
              </button>
              <button className="flex-1 glass border border-red-500/30 rounded-xl py-3 flex items-center justify-center gap-2 text-red-400 text-sm bg-red-500/5">
                <Shield size={16} /> SOS
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
