'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Clock, Wallet, User, Bike } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/history', icon: Clock, label: 'History' },
  { href: '/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user } = useAppStore();

  return (
    <>
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-rapido-border">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-rapido-orange rounded-full flex items-center justify-center">
              <Bike size={16} className="text-white" />
            </div>
            <span className="font-display text-xl tracking-wider text-white">RAPIDO</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-rapido-orange/20 border border-rapido-orange/30 flex items-center justify-center text-xs font-semibold text-rapido-orange">
              {user.name.charAt(0)}
            </div>
          </div>
        </div>
      </header>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-rapido-border">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-around">
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} className="flex flex-col items-center gap-1 group">
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200',
                  active ? 'bg-rapido-orange text-white' : 'text-rapido-muted group-hover:text-white'
                )}>
                  <Icon size={20} />
                </div>
                <span className={cn('text-[10px] font-medium', active ? 'text-rapido-orange' : 'text-rapido-muted')}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
