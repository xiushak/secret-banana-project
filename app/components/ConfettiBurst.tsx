"use client";

import React, { useEffect, useMemo } from "react";

type Props = {
  origin: { left: number; top: number };
  count?: number;
  duration?: number;
  onComplete?: () => void;
};

export default function ConfettiBurst({ origin, count = 90, duration = 600, onComplete }: Props) {
  const pieces = useMemo(() => {
    const colors = ["#FFD166", "#EF476F", "#06D6A0", "#118AB2", "#FFD1DC", "#F9C74F"];
    return Array.from({ length: count }).map((_, i) => {
      const x = Math.floor((Math.random() * 2 - 1) * 220); // -220..220 px
      const y = -Math.floor(80 + Math.random() * 300); // -80 .. -380 px (upward)
      const rot = Math.floor(Math.random() * 360);
      const size = Math.floor(6 + Math.random() * 12);
      const delay = Math.floor(Math.random() * 220); // ms
      const bg = colors[i % colors.length];
      return { id: i, x, y, rot, size, delay, bg };
    });
  }, [count]);

  useEffect(() => {
    const t = setTimeout(() => onComplete?.(), duration + 60);
    return () => clearTimeout(t);
  }, [duration, onComplete]);

  return (
    <div
      aria-hidden
      style={{ position: "fixed", left: 0, top: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 90 }}
    >
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={
            {
              position: "absolute",
              left: `${origin.left}px`,
              top: `${origin.top}px`,
              width: `${p.size}px`,
              height: `${Math.floor(p.size * 0.6)}px`,
              borderRadius: "2px",
              background: p.bg,
              transformOrigin: "center",
              animation: `confetti ${duration}ms cubic-bezier(.16,1,.3,1) ${p.delay}ms forwards`,
              // css vars for the keyframes
              ["--x" as any]: `${p.x}px`,
              ["--y" as any]: `${p.y}px`,
              ["--rot" as any]: `${p.rot}deg`,
            } as React.CSSProperties
          }
        />
      ))}

      <style>{`
        @keyframes confetti {
          0% { transform: translate(0,0) rotate(0deg); opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translate(var(--x), var(--y)) rotate(var(--rot)); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
