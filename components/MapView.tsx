'use client';

import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/lib/store';

interface MapProps {
  showDriver?: boolean;
  className?: string;
}

export default function MapView({ showDriver = false, className = '' }: MapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { pickup, drop, rideStatus } = useAppStore();
  const animRef = useRef<number>(0);
  const [bikePos, setBikePos] = useState({ x: 0.2, y: 0.7 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width = canvas.offsetWidth;
    const H = canvas.height = canvas.offsetHeight;

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Background
      ctx.fillStyle = '#0F0F0F';
      ctx.fillRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = 'rgba(255,107,0,0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Roads
      const roads = [
        { x1: 0, y1: H * 0.35, x2: W, y2: H * 0.35 },
        { x1: 0, y1: H * 0.65, x2: W, y2: H * 0.65 },
        { x1: W * 0.3, y1: 0, x2: W * 0.3, y2: H },
        { x1: W * 0.7, y1: 0, x2: W * 0.7, y2: H },
        { x1: 0, y1: H * 0.5, x2: W, y2: H * 0.5 },
        { x1: W * 0.5, y1: 0, x2: W * 0.5, y2: H },
      ];

      roads.forEach(({ x1, y1, x2, y2 }) => {
        ctx.strokeStyle = '#1E1E1E';
        ctx.lineWidth = 16;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,107,0,0.12)';
        ctx.lineWidth = 1;
        ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.setLineDash([]);
      });

      // Buildings (rectangles)
      const buildings = [
        { x: 0.05, y: 0.05, w: 0.2, h: 0.25 },
        { x: 0.38, y: 0.05, w: 0.25, h: 0.25 },
        { x: 0.75, y: 0.05, w: 0.2, h: 0.25 },
        { x: 0.05, y: 0.42, w: 0.2, h: 0.18 },
        { x: 0.38, y: 0.42, w: 0.25, h: 0.18 },
        { x: 0.75, y: 0.42, w: 0.2, h: 0.18 },
        { x: 0.05, y: 0.72, w: 0.2, h: 0.23 },
        { x: 0.38, y: 0.72, w: 0.25, h: 0.23 },
        { x: 0.75, y: 0.72, w: 0.2, h: 0.23 },
      ];

      buildings.forEach(({ x, y, w, h }) => {
        ctx.fillStyle = '#161616';
        ctx.strokeStyle = 'rgba(255,107,0,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x * W, y * H, w * W, h * H, 3);
        ctx.fill();
        ctx.stroke();
      });

      // Route line if both pickup and drop
      if (pickup && drop) {
        const px = W * 0.3, py = H * 0.65;
        const dx = W * 0.7, dy = H * 0.35;
        const grad = ctx.createLinearGradient(px, py, dx, dy);
        grad.addColorStop(0, '#FF6B00');
        grad.addColorStop(1, '#FFB800');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.bezierCurveTo(px + (dx - px) * 0.5, py, px, dy, dx, dy);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Pickup marker
      if (pickup) {
        const px = W * 0.3, py = H * 0.65;
        // Ping
        ctx.strokeStyle = `rgba(255,107,0,${0.3 - (t % 60) / 200})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 10 + (t % 60) / 4, 0, Math.PI * 2);
        ctx.stroke();
        // Dot
        ctx.fillStyle = '#FF6B00';
        ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
        // Label
        ctx.fillStyle = '#FF6B00';
        ctx.font = 'bold 11px DM Sans';
        ctx.fillText('PICKUP', px + 12, py - 8);
      }

      // Drop marker
      if (drop) {
        const dx = W * 0.7, dy = H * 0.35;
        ctx.fillStyle = '#FFB800';
        ctx.beginPath(); ctx.arc(dx, dy, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(dx, dy, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFB800';
        ctx.font = 'bold 11px DM Sans';
        ctx.fillText('DROP', dx + 12, dy - 8);
      }

      // Animated bike
      if (showDriver || rideStatus === 'riding') {
        const bx = bikePos.x * W + Math.sin(t * 0.03) * 20;
        const by = bikePos.y * H + Math.cos(t * 0.02) * 10;
        // Bike shadow
        ctx.fillStyle = 'rgba(255,107,0,0.2)';
        ctx.beginPath(); ctx.ellipse(bx, by + 12, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
        // Bike body
        ctx.fillStyle = '#FF6B00';
        ctx.font = '22px serif';
        ctx.fillText('🏍️', bx - 12, by + 6);
      }

      t++;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [pickup, drop, showDriver, rideStatus, bikePos]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full ${className}`}
      style={{ display: 'block' }}
    />
  );
}
