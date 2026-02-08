"use client";

import React, { useMemo } from "react";

export default function ConfettiRain({ count = 70 }: { count?: number }) {
  const pieces = useMemo(() => {
    const colors = ["#FFD166", "#EF476F", "#06D6A0", "#118AB2", "#FFD1DC", "#F9C74F"];
    return Array.from({ length: count }).map((_, i) => {
      const left = Math.floor(Math.random() * 100); // percent
      const size = Math.floor(6 + Math.random() * 14);
      const duration = (4 + Math.random() * 6).toFixed(2); // seconds
      const delay = (Math.random() * -6).toFixed(2); // negative for already-falling pieces
      const rot = Math.floor(Math.random() * 360);
      const bg = colors[i % colors.length];
      return { id: i, left, size, duration, delay, rot, bg };
    });
  }, [count]);

  return (
    <div
      aria-hidden
      className="confetti-rain"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: "-10vh",
            width: `${p.size}px`,
            height: `${Math.max(4, Math.floor(p.size * 0.6))}px`,
            background: p.bg,
            borderRadius: "2px",
            transform: `rotate(${p.rot}deg)`,
            opacity: 0.95,
            animation: `fall ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          20% { opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0.9; }
        }
      `}</style>
    </div>
  );
}
