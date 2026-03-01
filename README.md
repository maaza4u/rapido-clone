# 🏍️ Rapido Clone — Full Stack Ride Hailing App

A fully functional Rapido-like bike taxi and cab booking app built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Zustand**.

![Rapido Clone](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwindcss)

## ✨ Features

### 🚀 User App
- **Home Screen** — Search pickup & drop with smart suggestions
- **Ride Booking** — Bike, Auto, Cab with live fare estimation
- **Driver Search** — Animated driver matching with progress bar
- **Live Tracking** — Simulated ride progress with map animation
- **Ride History** — Full history with expandable driver details
- **Wallet** — Add money via UPI/Card/Net Banking, transaction history
- **Profile** — Edit profile, refer & earn, stats dashboard

### 🏍️ Driver Dashboard
- Online/Offline toggle
- Live ride request notifications
- Accept/Decline rides
- Earnings tracker (daily + weekly chart)
- Active ride management

### 🗺️ Interactive Map
- Canvas-based animated city map
- Pickup & drop markers with animations
- Animated bike icon tracking

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **Next.js 14** | App Router, Server/Client Components |
| **TypeScript** | Full type safety |
| **Tailwind CSS** | Styling & responsive design |
| **Zustand** | Global state management |
| **Framer Motion** | Animations |
| **Lucide React** | Icons |
| **React Hot Toast** | Notifications |
| **HTML5 Canvas** | Map rendering |

## 📁 Project Structure

```
rapido-clone/
├── app/
│   ├── page.tsx          # Home / Booking screen
│   ├── booking/          # Ride booking flow
│   ├── history/          # Ride history
│   ├── wallet/           # Wallet & payments
│   ├── profile/          # User profile
│   ├── driver/           # Driver dashboard
│   ├── auth/             # Login / OTP screen
│   └── globals.css       # Global styles
├── components/
│   ├── Navbar.tsx        # Top & bottom navigation
│   └── MapView.tsx       # Canvas map simulation
├── lib/
│   ├── store.ts          # Zustand state store
│   └── utils.ts          # Utilities & constants
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/maaza4u/rapido-clone.git
cd rapido-clone

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📤 Push to GitHub (Quick Setup)

```bash
# Navigate to project
cd rapido-clone

# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "🏍️ feat: initial Rapido clone - full stack ride hailing app"

# Add your GitHub repo as remote
git remote add origin https://github.com/maaza4u/rapido-clone.git

# Push to main
git push -u origin main
```

## 🔮 Future Enhancements

- [ ] Real Google Maps integration
- [ ] Socket.io for real-time driver tracking
- [ ] Node.js/Express backend with MongoDB
- [ ] Push notifications (FCM)
- [ ] Payment gateway (Razorpay)
- [ ] Admin dashboard
- [ ] Driver app (React Native)

## 📱 Pages & Routes

| Route | Description |
|---|---|
| `/` | Home with booking form |
| `/booking` | Ride booking & driver matching |
| `/history` | Ride history |
| `/wallet` | Wallet & transactions |
| `/profile` | User profile |
| `/driver` | Driver dashboard |
| `/auth` | Login with OTP |

## 🎨 Design System

- **Primary**: `#FF6B00` (Rapido Orange)
- **Accent**: `#FFB800` (Rapido Yellow)  
- **Background**: `#0A0A0A` (Near Black)
- **Card**: `#141414`
- **Font**: Bebas Neue (Display) + DM Sans (Body)

---

Made with ❤️ by [maaza4u](https://github.com/maaza4u)
