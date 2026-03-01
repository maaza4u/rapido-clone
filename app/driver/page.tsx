'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Star, DollarSign, MapPin, Clock, ToggleLeft, ToggleRight, Bike } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const MOCK_REQUESTS = [
  { id: 1, pickup: 'Koramangala 5th Block', drop: 'Indiranagar 100ft Road', distance: '6.2 km', fare: 89, rideType: '🏍️' },
  { id: 2, pickup: 'HSR Layout Sector 4', drop: 'MG Road Metro', distance: '11 km', fare: 145, rideType: '🏍️' },
  { id: 3, pickup: 'Jayanagar 4th Block', drop: 'Lalbagh Gate', distance: '3.5 km', fare: 55, rideType: '🏍️' },
];

export default function DriverPage() {
  const [isOnline, setIsOnline] = useState(false);
  const [todayEarnings, setTodayEarnings] = useState(850);
  const [todayRides, setTodayRides] = useState(12);
  const [requests, setRequests] = useState(MOCK_REQUESTS);
  const [activeRequest, setActiveRequest] = useState<null | typeof MOCK_REQUESTS[0]>(null);

  const toggleOnline = () => {
    setIsOnline(!isOnline);
    toast(isOnline ? 'You are now offline' : '🟢 You are online! Ready to receive rides');
  };

  const acceptRide = (req: typeof MOCK_REQUESTS[0]) => {
    setActiveRequest(req);
    setRequests(r => r.filter(r => r.id !== req.id));
    toast.success(`Ride accepted! Head to ${req.pickup}`);
  };

  const completeRide = () => {
    if (!activeRequest) return;
    setTodayEarnings(e => e + activeRequest.fare);
    setTodayRides(r => r + 1);
    setActiveRequest(null);
    toast.success(`Ride completed! +${formatCurrency(activeRequest.fare)} earned 🎉`);
  };

  return (
    <main className="min-h-screen bg-rapido-dark">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-rapido-border">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft size={20} className="text-white" />
            <div className="w-7 h-7 bg-rapido-orange rounded-full flex items-center justify-center">
              <Bike size={13} className="text-white" />
            </div>
            <span className="font-display text-lg tracking-wider text-white">RAPIDO DRIVER</span>
          </Link>
          <button
            onClick={toggleOnline}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all',
              isOnline ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-rapido-card text-rapido-muted border border-rapido-border'
            )}
          >
            <div className={cn('w-2 h-2 rounded-full', isOnline ? 'bg-green-400' : 'bg-rapido-muted')} />
            {isOnline ? 'ONLINE' : 'OFFLINE'}
          </button>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 pt-20 pb-8">

        {/* Driver Profile */}
        <div className="glass border border-rapido-border rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-rapido-orange flex items-center justify-center text-2xl font-bold text-white">R</div>
            <div className="flex-1">
              <p className="text-white font-bold">Ravi Kumar</p>
              <p className="text-rapido-muted text-xs">Honda Activa · KA-01-HX-1234</p>
              <div className="flex items-center gap-1 mt-1">
                <Star size={12} className="text-rapido-yellow fill-rapido-yellow" />
                <span className="text-white text-xs font-bold">4.8</span>
                <span className="text-rapido-muted text-xs">· 523 rides</span>
              </div>
            </div>
            <div className={cn(
              'px-3 py-1.5 rounded-full text-xs font-bold',
              isOnline ? 'bg-green-500/20 text-green-400' : 'bg-rapido-card text-rapido-muted'
            )}>
              {isOnline ? '🟢 Active' : '⚫ Offline'}
            </div>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="glass border border-rapido-border rounded-xl p-4">
            <p className="text-rapido-muted text-xs mb-1">Today's Earnings</p>
            <p className="text-rapido-orange font-bold text-2xl">{formatCurrency(todayEarnings)}</p>
            <p className="text-rapido-muted text-xs mt-1">💰 Cash + Wallet</p>
          </div>
          <div className="glass border border-rapido-border rounded-xl p-4">
            <p className="text-rapido-muted text-xs mb-1">Rides Today</p>
            <p className="text-white font-bold text-2xl">{todayRides}</p>
            <p className="text-rapido-muted text-xs mt-1">⭐ 4.9 avg rating</p>
          </div>
        </div>

        {/* Weekly Earnings */}
        <div className="glass border border-rapido-border rounded-2xl p-4 mb-4">
          <p className="text-white font-semibold mb-3">Weekly Earnings</p>
          <div className="flex items-end gap-2 h-20">
            {[520, 680, 420, 850, 1100, 760, 850].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={cn('w-full rounded-t-sm', i === 6 ? 'bg-rapido-orange' : 'bg-rapido-card')}
                  style={{ height: `${(val / 1100) * 64}px` }}
                />
                <span className="text-rapido-muted text-[9px]">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Ride */}
        {activeRequest && (
          <div className="glass border border-rapido-orange/40 rounded-2xl p-4 mb-4 bg-rapido-orange/5 fade-slide-in">
            <p className="text-rapido-orange text-xs font-bold mb-3 uppercase tracking-wide">🚀 Active Ride</p>
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-rapido-orange flex-shrink-0" />
                <p className="text-white text-sm">{activeRequest.pickup}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rapido-yellow flex-shrink-0" />
                <p className="text-white text-sm">{activeRequest.drop}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-rapido-muted text-xs">📍 {activeRequest.distance}</span>
              <span className="text-rapido-orange font-bold">{formatCurrency(activeRequest.fare)}</span>
            </div>
            <button
              onClick={completeRide}
              className="w-full mt-3 py-3 bg-green-500 rounded-xl text-white font-bold text-sm hover:bg-green-600 transition-colors"
            >
              Complete Ride ✓
            </button>
          </div>
        )}

        {/* Ride Requests */}
        {isOnline && !activeRequest && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-white font-semibold">Ride Requests</p>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs">Live</span>
              </div>
            </div>
            {requests.length === 0 ? (
              <div className="text-center py-12 glass border border-rapido-border rounded-2xl">
                <span className="text-4xl mb-3 block bike-animate">🏍️</span>
                <p className="text-white font-medium">Waiting for ride requests...</p>
                <p className="text-rapido-muted text-sm mt-1">Stay online to receive rides</p>
              </div>
            ) : (
              <div className="space-y-3">
                {requests.map((req) => (
                  <div key={req.id} className="glass border border-rapido-border rounded-xl p-4 fade-slide-in">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="text-2xl mt-0.5">{req.rideType}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-1.5 mb-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-rapido-orange" />
                          <p className="text-white text-sm">{req.pickup}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-rapido-yellow" />
                          <p className="text-white text-sm">{req.drop}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-rapido-orange font-bold">{formatCurrency(req.fare)}</p>
                        <p className="text-rapido-muted text-xs">{req.distance}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => acceptRide(req)}
                        className="flex-1 py-2.5 bg-rapido-orange rounded-xl text-white font-semibold text-sm hover:bg-orange-500 transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => setRequests(r => r.filter(r => r.id !== req.id))}
                        className="flex-1 py-2.5 glass border border-rapido-border rounded-xl text-rapido-muted text-sm hover:text-white transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!isOnline && (
          <div className="text-center py-12 glass border border-rapido-border rounded-2xl">
            <span className="text-5xl mb-4 block">😴</span>
            <p className="text-white font-semibold text-lg">You're offline</p>
            <p className="text-rapido-muted text-sm mb-4 mt-2">Go online to start receiving ride requests</p>
            <button
              onClick={toggleOnline}
              className="bg-rapido-orange text-white px-8 py-3 rounded-xl font-bold orange-glow hover:bg-orange-500 transition-all"
            >
              Go Online
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
