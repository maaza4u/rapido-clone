import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Rapido — Bike Taxi & Cab',
  description: 'India\'s fastest bike taxi and cab service. Book rides instantly.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-rapido-dark text-white font-body antialiased">
        <Toaster
          position="top-center"
          toastOptions={{
            style: { background: '#141414', color: '#fff', border: '1px solid #2A2A2A' },
            success: { iconTheme: { primary: '#FF6B00', secondary: '#fff' } },
          }}
        />
        {children}
      </body>
    </html>
  );
}
