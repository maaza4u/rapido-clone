#!/bin/bash
# 🚀 One-click GitHub push script for Rapido Clone
# Run: chmod +x push-to-github.sh && ./push-to-github.sh

echo "🏍️ Rapido Clone — GitHub Push Script"
echo "======================================"

# Initialize git if not already
if [ ! -d ".git" ]; then
  echo "📦 Initializing git repository..."
  git init
fi

# Stage all files
echo "📁 Staging all files..."
git add .

# Commit
echo "✅ Creating commit..."
git commit -m "🏍️ feat: Rapido clone - full stack ride hailing app

Features:
- Home screen with ride booking (Bike/Auto/Cab)
- Real-time driver search animation
- Live ride tracking simulation
- Wallet with UPI/Card/Net Banking
- Ride history with driver details
- Driver dashboard with earnings tracker
- OTP-based authentication
- Canvas-based interactive map
- Zustand global state management
- Next.js 14 + TypeScript + Tailwind CSS"

# Add remote — update this URL!
echo ""
echo "⚠️  Now run these commands to push:"
echo ""
echo "  git remote add origin https://github.com/maaza4u/rapido-clone.git"
echo "  git branch -M main"
echo "  git push -u origin main"
echo ""
echo "✅ Done! Your code is ready to push."
