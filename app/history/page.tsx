'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { Clock, MapPin, Star, ChevronRight, CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useAppStore } from '@/lib/store';
import { formatCurrency, formatDate, formatTime, RIDE_TYPES } from '@/lib/utils';
import { Ride } from '@/lib/store';

function RideCard({ ride }: { ride: Ride }) {
  const [expanded, setExpanded] = useState(false);
  const rideType = RIDE_TYPES.find(r => r.id === ride.rideType);

  return (
    <div className="glass border border-rapido-border rounded-2xl overflow-hidden mb-3 transition-all duration-200">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 text-left"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-rapido-orange/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">{rideType?.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <p className="text-white font-semibold text-sm">{ride.pickup.name} → {ride.drop.name}</p>
              <span className="text-rapido-orange font-bold ml-2">{formatCurrency(ride.fare)}</span>
            </div>
            <p className="text-rapido-muted text-xs">{formatDate(ride.timestamp)} · {formatTime(ride.timestamp)}</p>
            <div className="flex gap-3 mt-2">
              <span className="text-rapido-muted text-xs">📍 {ride.distance}</span>
              <span className="text-rapido-muted text-xs">⏱ {ride.duration}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">Completed</span>
            </div>
          </div>
        </div>
      </button>

      {expanded && ride.driver && (
        <div className="border-t border-rapido-border p-4 bg-white/[0.02]">
          <p className="text-rapido-muted text-xs uppercase tracking-wide mb-3">Driver Details</p>
          <div className="flex items-center gap-3 mb-3">
            <img src={ride.driver.photo} alt={ride.driver.name} className="w-12 h-12 rounded-full border border-rapido-border" />
            <div>
              <p className="text-white font-medium">{ride.driver.name}</p>
              <p className="text-rapido-muted text-xs">{ride.driver.vehicle} · {ride.driver.plate}</p>
            </div>
            <div className="ml-auto flex items-center gap-1">
              <Star size={14} className="text-rapido-yellow fill-rapido-yellow" />
              <span className="text-white font-bold text-sm">{ride.driver.rating}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-rapido-card rounded-lg p-2.5">
              <p className="text-rapido-muted mb-1">From</p>
              <p className="text-white">{ride.pickup.name}</p>
              <p className="text-rapido-muted text-[10px]">{ride.pickup.address}</p>
            </div>
            <div className="bg-rapido-card rounded-lg p-2.5">
              <p className="text-rapido-muted mb-1">To</p>
              <p className="text-white">{ride.drop.name}</p>
              <p className="text-rapido-muted text-[10px]">{ride.drop.address}</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button className="flex-1 py-2 text-xs text-rapido-orange border border-rapido-orange/30 rounded-lg hover:bg-rapido-orange/10 transition-colors">
              Rate Ride
            </button>
            <button className="flex-1 py-2 text-xs text-white border border-rapido-border rounded-lg hover:bg-white/5 transition-colors">
              Get Receipt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function HistoryContent() {
  const { rideHistory } = useAppStore();
  const searchParams = useSearchParams();
  const completed = searchParams.get('completed');
  const [showBanner, setShowBanner] = useState(completed === '1');

  useEffect(() => {
    if (showBanner) {
      const t = setTimeout(() => setShowBanner(false), 4000);
      return () => clearTimeout(t);
    }
  }, [showBanner]);

  const totalSpent = rideHistory.reduce((acc, r) => acc + r.fare, 0);

  return (
    <main className="min-h-screen bg-rapido-dark pb-24 pt-14">
      <Navbar />
      <div className="max-w-md mx-auto px-4 pt-4">

        {showBanner && (
          <div className="mb-4 glass border border-green-500/30 rounded-2xl p-4 bg-green-500/5 flex items-center gap-3 fade-slide-in">
            <CheckCircle size={24} className="text-green-400 flex-shrink-0" />
            <div>
              <p className="text-white font-semibold">Ride Completed!</p>
              <p className="text-rapido-muted text-sm">Thanks for riding with Rapido 🎉</p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Total Rides', value: rideHistory.length, suffix: '' },
            { label: 'Total Spent', value: formatCurrency(totalSpent), suffix: '' },
            { label: 'Avg Rating', value: '4.8', suffix: '⭐' },
          ].map(({ label, value, suffix }) => (
            <div key={label} className="glass border border-rapido-border rounded-xl p-3 text-center">
              <p className="text-white font-bold text-lg">{value}{suffix}</p>
              <p className="text-rapido-muted text-[10px] mt-1">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">Ride History</h2>
          <span className="text-rapido-muted text-sm">{rideHistory.length} rides</span>
        </div>

        {rideHistory.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">🏍️</span>
            <p className="text-white font-semibold text-lg">No rides yet</p>
            <p className="text-rapido-muted text-sm mt-2">Book your first ride to get started!</p>
          </div>
        ) : (
          rideHistory.map((ride) => <RideCard key={ride.id} ride={ride} />)
        )}
      </div>
    </main>
  );
}

export default function HistoryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-rapido-dark" />}>
      <HistoryContent />
    </Suspense>
  );
}
