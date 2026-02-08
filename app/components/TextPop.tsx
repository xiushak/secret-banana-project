"use client";

import React, { useEffect, useState } from "react";

type TextPopItem = {
  id: number;
  left: number;
  top: number;
  rot: number;
  tilt: number;
  delta: number;
  size: number;
  color?: string;
};

export default function TextPop({
  text = "PLEASE",
  interval = 1000,
  popDuration = 800,
  maxItems = 40,
  randomColor = false,
  colors = ["#ff2e6d", "#00b4d8", "#6a0dad", "#f4c724", "#00c853"],
}: {
  text?: string;
  interval?: number;
  popDuration?: number;
  maxItems?: number;
  randomColor?: boolean;
  colors?: string[];
}) {
  const [items, setItems] = useState<TextPopItem[]>([]);

  useEffect(() => {
    let mounted = true;
    let counter = 0;

    function spawn() {
      const left = Math.floor(Math.random() * 92) + 4; // percent
      const top = Math.floor(Math.random() * 80) + 8; // percent
      const rot = Math.floor(Math.random() * 40) - 20;
      const tilt = Math.floor(Math.random() * 61) - 30; // final tilt (-30..30deg)
      const delta = Math.floor(Math.random() * 17) - 8; // pop offset (-8..8deg)
      const id = Date.now() + counter++;
      const color = randomColor
        ? colors[Math.floor(Math.random() * colors.length)]
        : "#ff2e6d";
      const size = Math.floor(Math.random() * 4) + 2; // font size between 2rem and 5rem
      const item = { id, left, top, rot, tilt, delta, size, color };

      setItems((s) => {
        const next = [...s, item];
        // cap the total items to avoid unbounded memory growth
        if (next.length > maxItems) next.shift();
        return next;
      });
    }

    const t = setInterval(spawn, interval);

    // spawn one immediately so user sees it right away
    // spawn();

    return () => {
      mounted = false;
      clearInterval(t);
    };
  }, [interval, popDuration, maxItems, randomColor, colors]);

  if (items.length === 0) return null;

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      {items.map((p) => (
        <div
          key={p.id}
          className="please-pop"
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: `${p.top}%`,
            transform: `translate(-50%,-50%) rotate(${p.tilt}deg)`,
            color: (p as any).color || "#ff2e6d",
            fontWeight: 800,
            fontSize: `${p.size}rem`,
            textShadow: "0 2px 6px rgba(0,0,0,0.35)",
            opacity: 1,
            // use CSS vars for per-item tilt + delta and animate a short pop that settles to the tilt
            ["--tilt" as any]: `${p.tilt}deg`,
            ["--delta" as any]: `${p.delta}deg`,
            animation: `please-pop ${popDuration}ms cubic-bezier(.2,.8,.2,1) forwards`,
            willChange: "transform, opacity",
            zIndex: 80,
          }}
        >
          {text}
        </div>
      ))}

      <style>{`
        @keyframes please-pop {
          0% { opacity: 1; transform: translate(-50%,-50%) translateY(12px) rotate(calc(var(--tilt) + var(--delta))) scale(1.06); }
          60% { transform: translate(-50%,-50%) translateY(-4px) rotate(calc(var(--tilt) - var(--delta)/2)) scale(1.02); }
          100% { transform: translate(-50%,-50%) translateY(0) rotate(var(--tilt)) scale(1); }
        }
      `}</style>
    </div>
  );
}
