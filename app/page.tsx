'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Navigation, Clock, ChevronRight, Shield, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import MapView from '@/components/MapView';
import { useAppStore } from '@/lib/store';
import { POPULAR_PLACES, RIDE_TYPES, formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function HomePage() {
  const router = useRouter();
  const { pickup, drop, setPickup, setDrop, selectedRideType, setRideType, rideHistory } = useAppStore();
  const [pickupSearch, setPickupSearch] = useState('');
  const [dropSearch, setDropSearch] = useState('');
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDropSuggestions, setShowDropSuggestions] = useState(false);
  const [step, setStep] = useState<'pickup' | 'drop' | 'confirm'>('pickup');

  const filteredPickup = POPULAR_PLACES.filter(p =>
    p.name.toLowerCase().includes(pickupSearch.toLowerCase()) ||
    p.address.toLowerCase().includes(pickupSearch.toLowerCase())
  );

  const filteredDrop = POPULAR_PLACES.filter(p =>
    p.name.toLowerCase().includes(dropSearch.toLowerCase()) ||
    p.address.toLowerCase().includes(dropSearch.toLowerCase())
  );

  const handlePickupSelect = (place: typeof POPULAR_PLACES[0]) => {
    setPickup(place);
    setPickupSearch(place.name);
    setShowPickupSuggestions(false);
    setStep('drop');
  };

  const handleDropSelect = (place: typeof POPULAR_PLACES[0]) => {
    setDrop(place);
    setDropSearch(place.name);
    setShowDropSuggestions(false);
    setStep('confirm');
  };

  const handleBookRide = () => {
    if (!pickup || !drop) {
      toast.error('Please select pickup and drop locations');
      return;
    }
    router.push('/booking');
  };

  const recentRide = rideHistory[0];

  return (
    <main className="min-h-screen bg-rapido-dark pb-20 pt-14">
      <Navbar />

      {/* Map */}
      <div className="relative">
        <MapView className="h-56" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-rapido-dark" />
      </div>

      {/* Booking Panel */}
      <div className="max-w-md mx-auto px-4 -mt-8 relative z-10">
        {/* Title */}
        <div className="mb-4">
          <h1 className="font-display text-4xl text-white tracking-wide">
            WHERE TO <span className="text-rapido-orange">GO?</span>
          </h1>
          <p className="text-rapido-muted text-sm mt-1">Fast, safe rides at your fingertips</p>
        </div>

        {/* Location inputs */}
        <div className="glass rounded-2xl p-4 mb-4 border border-rapido-border">
          {/* Pickup */}
          <div className="relative mb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-rapido-orange/20 border-2 border-rapido-orange flex items-center justify-center flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-rapido-orange" />
              </div>
              <input
                type="text"
                placeholder="Enter pickup location"
                value={pickupSearch}
                onChange={(e) => { setPickupSearch(e.target.value); setShowPickupSuggestions(true); }}
                onFocus={() => setShowPickupSuggestions(true)}
                className="flex-1 bg-transparent text-white placeholder-rapido-muted text-sm outline-none"
              />
              <Navigation size={16} className="text-rapido-orange cursor-pointer" />
            </div>
            {showPickupSuggestions && pickupSearch && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-rapido-card border border-rapido-border rounded-xl overflow-hidden z-50 shadow-xl">
                {filteredPickup.slice(0, 5).map((place) => (
                  <button
                    key={place.name}
                    onClick={() => handlePickupSelect(place)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                  >
                    <MapPin size={14} className="text-rapido-orange flex-shrink-0" />
                    <div>
                      <p className="text-white text-sm font-medium">{place.name}</p>
                      <p className="text-rapido-muted text-xs">{place.address}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="h-px bg-rapido-border mx-8 mb-3" />

          {/* Drop */}
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-rapido-yellow/20 border-2 border-rapido-yellow flex items-center justify-center flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-rapido-yellow" />
              </div>
              <input
                type="text"
                placeholder="Enter drop location"
                value={dropSearch}
                onChange={(e) => { setDropSearch(e.target.value); setShowDropSuggestions(true); }}
                onFocus={() => setShowDropSuggestions(true)}
                className="flex-1 bg-transparent text-white placeholder-rapido-muted text-sm outline-none"
              />
              <Search size={16} className="text-rapido-muted" />
            </div>
            {showDropSuggestions && dropSearch && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-rapido-card border border-rapido-border rounded-xl overflow-hidden z-50 shadow-xl">
                {filteredDrop.slice(0, 5).map((place) => (
                  <button
                    key={place.name}
                    onClick={() => handleDropSelect(place)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
                  >
                    <MapPin size={14} className="text-rapido-yellow flex-shrink-0" />
                    <div>
                      <p className="text-white text-sm font-medium">{place.name}</p>
                      <p className="text-rapido-muted text-xs">{place.address}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Ride Type Selection */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {RIDE_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setRideType(type.id)}
              className={cn(
                'glass rounded-xl p-3 text-center transition-all duration-200 border',
                selectedRideType === type.id
                  ? 'border-rapido-orange bg-rapido-orange/10 orange-glow'
                  : 'border-rapido-border hover:border-white/20'
              )}
            >
              <span className="text-2xl block mb-1">{type.icon}</span>
              <p className="text-white text-xs font-semibold">{type.label}</p>
              <p className="text-rapido-muted text-[10px]">from ₹{type.baseFare}</p>
            </button>
          ))}
        </div>

        {/* Book Button */}
        <button
          onClick={handleBookRide}
          disabled={!pickup || !drop}
          className={cn(
            'w-full py-4 rounded-2xl font-semibold text-base transition-all duration-200',
            pickup && drop
              ? 'bg-rapido-orange text-white orange-glow hover:bg-orange-500 active:scale-98'
              : 'bg-rapido-card text-rapido-muted cursor-not-allowed border border-rapido-border'
          )}
        >
          {!pickup ? 'Select Pickup Location' : !drop ? 'Select Drop Location' : 'Book Ride →'}
        </button>

        {/* Popular Places */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-semibold text-sm">Popular Destinations</h2>
            <Clock size={14} className="text-rapido-muted" />
          </div>
          <div className="space-y-2">
            {POPULAR_PLACES.slice(0, 4).map((place) => (
              <button
                key={place.name}
                onClick={() => { if (!pickup) handlePickupSelect(place); else handleDropSelect(place); }}
                className="w-full flex items-center gap-3 glass border border-rapido-border rounded-xl px-4 py-3 hover:border-rapido-orange/30 transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-rapido-orange/10 flex items-center justify-center">
                  <MapPin size={14} className="text-rapido-orange" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white text-sm font-medium">{place.name}</p>
                  <p className="text-rapido-muted text-xs truncate">{place.address}</p>
                </div>
                <ChevronRight size={14} className="text-rapido-muted group-hover:text-rapido-orange transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Recent Ride */}
        {recentRide && (
          <div className="mt-6">
            <h2 className="text-white font-semibold text-sm mb-3">Recent Ride</h2>
            <div className="glass border border-rapido-border rounded-xl p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-white font-medium text-sm">{recentRide.pickup.name} → {recentRide.drop.name}</p>
                  <p className="text-rapido-muted text-xs mt-1">{recentRide.distance} • {recentRide.duration}</p>
                </div>
                <span className="text-rapido-orange font-bold">{formatCurrency(recentRide.fare)}</span>
              </div>
              <button
                onClick={() => {
                  setPickup(recentRide.pickup);
                  setDrop(recentRide.drop);
                  setPickupSearch(recentRide.pickup.name);
                  setDropSearch(recentRide.drop.name);
                  setStep('confirm');
                  toast.success('Locations restored!');
                }}
                className="text-rapido-orange text-xs font-medium flex items-center gap-1 hover:underline"
              >
                Book again <ChevronRight size={12} />
              </button>
            </div>
          </div>
        )}

        {/* Safety Banner */}
        <div className="mt-6 glass border border-rapido-border rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
            <Shield size={18} className="text-green-400" />
          </div>
          <div>
            <p className="text-white text-sm font-medium">Safety First</p>
            <p className="text-rapido-muted text-xs">All drivers are verified & helmets provided</p>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Star size={12} className="text-rapido-yellow fill-rapido-yellow" />
            <span className="text-white text-xs font-bold">4.8</span>
          </div>
        </div>
      </div>
    </main>
  );
}
