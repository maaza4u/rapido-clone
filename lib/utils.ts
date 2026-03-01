import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatDate(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export const RIDE_TYPES = [
  {
    id: 'bike' as const,
    label: 'Bike',
    icon: '🏍️',
    description: 'Fastest route',
    baseFare: 15,
    perKm: 8,
    perMin: 1,
  },
  {
    id: 'auto' as const,
    label: 'Auto',
    icon: '🛺',
    description: 'Comfortable & affordable',
    baseFare: 25,
    perKm: 12,
    perMin: 1.5,
  },
  {
    id: 'cab' as const,
    label: 'Cab',
    icon: '🚗',
    description: 'AC comfort ride',
    baseFare: 50,
    perKm: 18,
    perMin: 2,
  },
];

export function calculateFare(type: 'bike' | 'auto' | 'cab', distanceKm: number, durationMin: number): number {
  const rideType = RIDE_TYPES.find((r) => r.id === type)!;
  return Math.round(rideType.baseFare + distanceKm * rideType.perKm + durationMin * rideType.perMin);
}

export const POPULAR_PLACES = [
  { name: 'Koramangala', address: '5th Block, Koramangala, Bangalore', lat: 12.9352, lng: 77.6245 },
  { name: 'Indiranagar', address: '100 Feet Road, Indiranagar, Bangalore', lat: 12.9784, lng: 77.6408 },
  { name: 'MG Road', address: 'MG Road Metro Station, Bangalore', lat: 12.9756, lng: 77.6097 },
  { name: 'Whitefield', address: 'ITPL Main Road, Whitefield, Bangalore', lat: 12.9698, lng: 77.7499 },
  { name: 'Electronic City', address: 'Phase 1, Electronic City, Bangalore', lat: 12.8399, lng: 77.6770 },
  { name: 'HSR Layout', address: 'Sector 4, HSR Layout, Bangalore', lat: 12.9121, lng: 77.6446 },
  { name: 'Jayanagar', address: '4th Block, Jayanagar, Bangalore', lat: 12.9280, lng: 77.5826 },
  { name: 'Malleswaram', address: '8th Cross, Malleswaram, Bangalore', lat: 13.0025, lng: 77.5695 },
  { name: 'Yelahanka', address: 'New Town, Yelahanka, Bangalore', lat: 13.1007, lng: 77.5963 },
  { name: 'Marathahalli', address: 'Bridge, Marathahalli, Bangalore', lat: 12.9591, lng: 77.6975 },
];

export const MOCK_DRIVERS = [
  { id: 'd1', name: 'Ravi Kumar', rating: 4.8, vehicle: 'Honda Activa', plate: 'KA-01-HX-1234', phone: '9876543210', photo: 'https://ui-avatars.com/api/?name=Ravi+Kumar&background=FF6B00&color=fff&size=128', distance: '0.3 km', eta: '2 min' },
  { id: 'd2', name: 'Suresh Babu', rating: 4.6, vehicle: 'TVS Jupiter', plate: 'KA-05-AB-5678', phone: '9876543211', photo: 'https://ui-avatars.com/api/?name=Suresh+Babu&background=FF6B00&color=fff&size=128', distance: '0.5 km', eta: '3 min' },
  { id: 'd3', name: 'Mohan Das', rating: 4.9, vehicle: 'Hero Splendor', plate: 'KA-03-MN-9012', phone: '9876543212', photo: 'https://ui-avatars.com/api/?name=Mohan+Das&background=FF6B00&color=fff&size=128', distance: '0.7 km', eta: '4 min' },
];
