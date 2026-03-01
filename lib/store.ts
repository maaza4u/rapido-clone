import { create } from 'zustand';

export type RideStatus = 'idle' | 'searching' | 'found' | 'riding' | 'completed';

export interface Location {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface Driver {
  id: string;
  name: string;
  rating: number;
  vehicle: string;
  plate: string;
  phone: string;
  photo: string;
  distance: string;
  eta: string;
}

export interface Ride {
  id: string;
  pickup: Location;
  drop: Location;
  driver?: Driver;
  fare: number;
  distance: string;
  duration: string;
  status: RideStatus;
  rideType: 'bike' | 'auto' | 'cab';
  timestamp: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  walletBalance: number;
  totalRides: number;
}

interface AppState {
  user: User;
  currentRide: Ride | null;
  rideHistory: Ride[];
  rideStatus: RideStatus;
  pickup: Location | null;
  drop: Location | null;
  selectedRideType: 'bike' | 'auto' | 'cab';
  setPickup: (loc: Location) => void;
  setDrop: (loc: Location) => void;
  setRideType: (type: 'bike' | 'auto' | 'cab') => void;
  setRideStatus: (status: RideStatus) => void;
  startRide: (ride: Ride) => void;
  completeRide: () => void;
  addWalletBalance: (amount: number) => void;
  resetBooking: () => void;
}

const mockHistory: Ride[] = [
  {
    id: 'r1',
    pickup: { name: 'Koramangala', address: '5th Block, Koramangala, Bangalore', lat: 12.9352, lng: 77.6245 },
    drop: { name: 'Indiranagar', address: '100 Feet Road, Indiranagar, Bangalore', lat: 12.9784, lng: 77.6408 },
    fare: 89, distance: '6.2 km', duration: '18 min',
    rideType: 'bike', status: 'completed',
    timestamp: new Date(Date.now() - 86400000),
    driver: { id: 'd1', name: 'Ravi Kumar', rating: 4.8, vehicle: 'Honda Activa', plate: 'KA-01-HX-1234', phone: '9876543210', photo: 'https://ui-avatars.com/api/?name=Ravi+Kumar&background=FF6B00&color=fff', distance: '0.3 km', eta: '2 min' },
  },
  {
    id: 'r2',
    pickup: { name: 'HSR Layout', address: 'Sector 4, HSR Layout, Bangalore', lat: 12.9121, lng: 77.6446 },
    drop: { name: 'MG Road', address: 'MG Road Metro Station, Bangalore', lat: 12.9756, lng: 77.6097 },
    fare: 145, distance: '11.3 km', duration: '28 min',
    rideType: 'auto', status: 'completed',
    timestamp: new Date(Date.now() - 172800000),
    driver: { id: 'd2', name: 'Suresh Babu', rating: 4.6, vehicle: 'Bajaj RE', plate: 'KA-05-AB-5678', phone: '9876543211', photo: 'https://ui-avatars.com/api/?name=Suresh+Babu&background=FF6B00&color=fff', distance: '0.5 km', eta: '3 min' },
  },
  {
    id: 'r3',
    pickup: { name: 'Electronic City', address: 'Phase 1, Electronic City, Bangalore', lat: 12.8399, lng: 77.6770 },
    drop: { name: 'Whitefield', address: 'ITPL Main Road, Whitefield, Bangalore', lat: 12.9698, lng: 77.7499 },
    fare: 320, distance: '22.1 km', duration: '45 min',
    rideType: 'cab', status: 'completed',
    timestamp: new Date(Date.now() - 259200000),
    driver: { id: 'd3', name: 'Mohan Das', rating: 4.9, vehicle: 'Maruti Swift', plate: 'KA-03-MN-9012', phone: '9876543212', photo: 'https://ui-avatars.com/api/?name=Mohan+Das&background=FF6B00&color=fff', distance: '0.8 km', eta: '4 min' },
  },
];

export const useAppStore = create<AppState>((set) => ({
  user: {
    id: 'u1', name: 'Maaz Ahmed', email: 'maaza4u@gmail.com',
    phone: '+91 98765 43210', walletBalance: 485, totalRides: 47,
  },
  currentRide: null,
  rideHistory: mockHistory,
  rideStatus: 'idle',
  pickup: null,
  drop: null,
  selectedRideType: 'bike',
  setPickup: (loc) => set({ pickup: loc }),
  setDrop: (loc) => set({ drop: loc }),
  setRideType: (type) => set({ selectedRideType: type }),
  setRideStatus: (status) => set({ rideStatus: status }),
  startRide: (ride) => set({ currentRide: ride, rideStatus: 'riding' }),
  completeRide: () =>
    set((state) => ({
      rideHistory: state.currentRide
        ? [{ ...state.currentRide, status: 'completed' as RideStatus }, ...state.rideHistory]
        : state.rideHistory,
      currentRide: null,
      rideStatus: 'idle',
      pickup: null,
      drop: null,
    })),
  addWalletBalance: (amount) =>
    set((state) => ({ user: { ...state.user, walletBalance: state.user.walletBalance + amount } })),
  resetBooking: () => set({ pickup: null, drop: null, rideStatus: 'idle', currentRide: null }),
}));
