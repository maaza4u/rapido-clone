'use client';

import { useState } from 'react';
import { User, Phone, Mail, Shield, Bell, HelpCircle, Star, ChevronRight, LogOut, Bike, Award, Edit } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useAppStore } from '@/lib/store';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, rideHistory } = useAppStore();
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user.name);

  const totalSpent = rideHistory.reduce((acc, r) => acc + r.fare, 0);

  const menuItems = [
    { icon: Bell, label: 'Notifications', sub: 'Ride updates, offers', action: () => toast('Coming soon!') },
    { icon: Shield, label: 'Safety Features', sub: 'Emergency contacts, SOS', action: () => toast('Coming soon!') },
    { icon: HelpCircle, label: 'Help & Support', sub: '24/7 customer support', action: () => toast('Coming soon!') },
  ];

  return (
    <main className="min-h-screen bg-rapido-dark pb-24 pt-14">
      <Navbar />
      <div className="max-w-md mx-auto px-4 pt-4">

        {/* Profile Card */}
        <div className="glass border border-rapido-border rounded-3xl p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-rapido-orange flex items-center justify-center text-3xl font-bold text-white border-4 border-rapido-orange/30">
                {user.name.charAt(0)}
              </div>
              <button
                onClick={() => setEditMode(!editMode)}
                className="absolute -bottom-1 -right-1 w-7 h-7 bg-rapido-orange rounded-full flex items-center justify-center border-2 border-rapido-dark"
              >
                <Edit size={12} className="text-white" />
              </button>
            </div>
            <div className="flex-1">
              {editMode ? (
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-rapido-card border border-rapido-orange rounded-lg px-3 py-1.5 text-white text-lg font-bold w-full outline-none mb-1"
                  onBlur={() => { setEditMode(false); toast.success('Profile updated!'); }}
                  autoFocus
                />
              ) : (
                <h2 className="text-white text-xl font-bold">{name}</h2>
              )}
              <div className="flex items-center gap-1 mt-1">
                <Phone size={12} className="text-rapido-muted" />
                <p className="text-rapido-muted text-sm">{user.phone}</p>
              </div>
              <div className="flex items-center gap-1">
                <Mail size={12} className="text-rapido-muted" />
                <p className="text-rapido-muted text-sm">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Bike, label: 'Total Rides', value: rideHistory.length },
              { icon: Star, label: 'Avg Rating', value: '4.9' },
              { icon: Award, label: 'Points', value: '1,240' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-rapido-card rounded-xl p-3 text-center border border-rapido-border">
                <Icon size={18} className="text-rapido-orange mx-auto mb-1.5" />
                <p className="text-white font-bold text-base">{value}</p>
                <p className="text-rapido-muted text-[10px]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Wallet Summary */}
        <div className="glass border border-rapido-border rounded-2xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-rapido-muted text-xs mb-1">Wallet Balance</p>
              <p className="text-white font-bold text-2xl">{formatCurrency(user.walletBalance)}</p>
            </div>
            <div className="text-right">
              <p className="text-rapido-muted text-xs mb-1">Total Spent</p>
              <p className="text-rapido-orange font-bold text-lg">{formatCurrency(totalSpent)}</p>
            </div>
          </div>
        </div>

        {/* Referral Banner */}
        <div className="relative overflow-hidden rounded-2xl p-4 mb-6" style={{
          background: 'linear-gradient(135deg, rgba(255,107,0,0.2) 0%, rgba(255,184,0,0.1) 100%)',
          border: '1px solid rgba(255,107,0,0.3)'
        }}>
          <div className="absolute right-0 top-0 text-6xl opacity-20">🎁</div>
          <h3 className="text-white font-bold mb-1">Refer & Earn ₹100</h3>
          <p className="text-rapido-muted text-xs mb-3">Invite friends and earn wallet credits for every successful referral</p>
          <button
            onClick={() => toast.success('Referral link copied! 🎉')}
            className="bg-rapido-orange text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-orange-500 transition-colors"
          >
            Share Referral Code
          </button>
        </div>

        {/* Menu */}
        <div className="space-y-2 mb-6">
          {menuItems.map(({ icon: Icon, label, sub, action }) => (
            <button
              key={label}
              onClick={action}
              className="w-full glass border border-rapido-border rounded-xl p-4 flex items-center gap-3 hover:border-white/20 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-rapido-orange/10 flex items-center justify-center">
                <Icon size={18} className="text-rapido-orange" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-white text-sm font-medium">{label}</p>
                <p className="text-rapido-muted text-xs">{sub}</p>
              </div>
              <ChevronRight size={16} className="text-rapido-muted group-hover:text-white transition-colors" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={() => toast('Logged out successfully')}
          className="w-full glass border border-red-500/20 rounded-xl p-4 flex items-center justify-center gap-2 text-red-400 hover:bg-red-500/5 transition-all"
        >
          <LogOut size={16} />
          <span className="text-sm font-medium">Log Out</span>
        </button>

        <p className="text-center text-rapido-muted text-xs mt-6">Rapido v2.0.0 · Made with ❤️ by maaza4u</p>
      </div>
    </main>
  );
}
