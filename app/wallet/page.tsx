'use client';

import { useState } from 'react';
import { Plus, ArrowDownLeft, ArrowUpRight, CreditCard, Smartphone, Building2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { useAppStore } from '@/lib/store';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const QUICK_AMOUNTS = [100, 200, 500, 1000];

const transactions = [
  { id: 1, type: 'credit', desc: 'Added via UPI', amount: 500, date: '2 days ago', icon: '💳' },
  { id: 2, type: 'debit', desc: 'Ride: Koramangala → Indiranagar', amount: 89, date: '2 days ago', icon: '🏍️' },
  { id: 3, type: 'credit', desc: 'Referral bonus', amount: 50, date: '5 days ago', icon: '🎁' },
  { id: 4, type: 'debit', desc: 'Ride: HSR Layout → MG Road', amount: 145, date: '5 days ago', icon: '🛺' },
  { id: 5, type: 'credit', desc: 'Added via Net Banking', amount: 1000, date: '1 week ago', icon: '🏦' },
  { id: 6, type: 'debit', desc: 'Ride: Electronic City → Whitefield', amount: 320, date: '1 week ago', icon: '🚗' },
];

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: Smartphone, desc: 'Google Pay, PhonePe, Paytm' },
  { id: 'card', label: 'Card', icon: CreditCard, desc: 'Credit / Debit Card' },
  { id: 'netbanking', label: 'Net Banking', icon: Building2, desc: 'All major banks' },
];

export default function WalletPage() {
  const { user, addWalletBalance } = useAppStore();
  const [customAmount, setCustomAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddMoney = (amount: number) => {
    setIsAdding(true);
    setTimeout(() => {
      addWalletBalance(amount);
      setIsAdding(false);
      setCustomAmount('');
      toast.success(`₹${amount} added to wallet!`);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-rapido-dark pb-24 pt-14">
      <Navbar />
      <div className="max-w-md mx-auto px-4 pt-4">

        {/* Balance Card */}
        <div className="relative overflow-hidden rounded-3xl p-6 mb-6" style={{
          background: 'linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FFB800 100%)'
        }}>
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-12 -left-6 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute top-4 right-20 w-16 h-16 rounded-full bg-white/5" />

          <div className="relative z-10">
            <p className="text-orange-100 text-sm font-medium mb-1">Rapido Wallet Balance</p>
            <h2 className="text-white font-display text-5xl tracking-wide mb-4">
              {formatCurrency(user.walletBalance)}
            </h2>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1.5 bg-white/20 rounded-full text-white text-xs font-medium">
                🔒 Secured
              </div>
              <div className="px-3 py-1.5 bg-white/20 rounded-full text-white text-xs font-medium">
                ⚡ Instant Rides
              </div>
            </div>
          </div>
        </div>

        {/* Add Money */}
        <div className="glass border border-rapido-border rounded-2xl p-4 mb-4">
          <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
            <Plus size={16} className="text-rapido-orange" /> Add Money
          </h3>

          {/* Quick amounts */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {QUICK_AMOUNTS.map((amt) => (
              <button
                key={amt}
                onClick={() => setCustomAmount(amt.toString())}
                className={cn(
                  'py-2 rounded-lg text-sm font-medium border transition-all',
                  customAmount === amt.toString()
                    ? 'bg-rapido-orange border-rapido-orange text-white'
                    : 'border-rapido-border text-rapido-muted hover:border-white/30 hover:text-white'
                )}
              >
                ₹{amt}
              </button>
            ))}
          </div>

          {/* Custom amount */}
          <div className="relative mb-3">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-rapido-muted text-sm">₹</span>
            <input
              type="number"
              placeholder="Enter custom amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full bg-rapido-card border border-rapido-border rounded-xl px-8 py-3 text-white text-sm outline-none focus:border-rapido-orange transition-colors"
            />
          </div>

          {/* Payment Methods */}
          <div className="space-y-2 mb-3">
            {PAYMENT_METHODS.map(({ id, label, icon: Icon, desc }) => (
              <button
                key={id}
                onClick={() => setSelectedMethod(id)}
                className={cn(
                  'w-full flex items-center gap-3 p-3 rounded-xl border transition-all',
                  selectedMethod === id
                    ? 'border-rapido-orange bg-rapido-orange/5'
                    : 'border-rapido-border hover:border-white/20'
                )}
              >
                <div className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center',
                  selectedMethod === id ? 'bg-rapido-orange/20' : 'bg-rapido-card'
                )}>
                  <Icon size={16} className={selectedMethod === id ? 'text-rapido-orange' : 'text-rapido-muted'} />
                </div>
                <div className="text-left">
                  <p className="text-white text-sm font-medium">{label}</p>
                  <p className="text-rapido-muted text-xs">{desc}</p>
                </div>
                <div className={cn(
                  'ml-auto w-4 h-4 rounded-full border-2 transition-all',
                  selectedMethod === id ? 'border-rapido-orange bg-rapido-orange' : 'border-rapido-muted'
                )} />
              </button>
            ))}
          </div>

          <button
            onClick={() => customAmount && handleAddMoney(parseInt(customAmount))}
            disabled={!customAmount || isAdding}
            className={cn(
              'w-full py-3.5 rounded-xl font-semibold text-sm transition-all',
              customAmount && !isAdding
                ? 'bg-rapido-orange text-white orange-glow hover:bg-orange-500'
                : 'bg-rapido-card text-rapido-muted cursor-not-allowed'
            )}
          >
            {isAdding ? '⏳ Processing...' : `Add ${customAmount ? formatCurrency(parseInt(customAmount)) : 'Money'}`}
          </button>
        </div>

        {/* Transaction History */}
        <div>
          <h3 className="text-white font-semibold mb-3">Transaction History</h3>
          <div className="space-y-2">
            {transactions.map((t) => (
              <div key={t.id} className="glass border border-rapido-border rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rapido-card flex items-center justify-center text-xl flex-shrink-0">
                  {t.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{t.desc}</p>
                  <p className="text-rapido-muted text-xs">{t.date}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {t.type === 'credit'
                    ? <ArrowDownLeft size={14} className="text-green-400" />
                    : <ArrowUpRight size={14} className="text-red-400" />
                  }
                  <span className={cn('font-bold text-sm', t.type === 'credit' ? 'text-green-400' : 'text-red-400')}>
                    {t.type === 'credit' ? '+' : '-'}{formatCurrency(t.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
