"use client";

import React, { useEffect, useState } from "react";

type GifItem = {
  id: number;
  src: string;
  direction: "left" | "right";
  top: number;
  size: number;
  duration: number;
  spinDuration: number;
};

export default function SpinningGifs({
  paths,
  spawnInterval = 700,
  maxItems = 6,
}: {
  paths: string[];
  spawnInterval?: number;
  maxItems?: number;
}) {
  const [items, setItems] = useState<GifItem[]>([]);

  useEffect(() => {
    const styleId = "spinning-gifs-styles";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        @keyframes move-ltr { from { transform: translateX(0); } to { transform: translateX(110vw); } }
        @keyframes move-rtl { from { transform: translateX(0); } to { transform: translateX(-110vw); } }
        @keyframes spin-360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `;
      document.head.appendChild(style);
    }

    const interval = setInterval(() => {
      setItems((prev) => {
        if (prev.length >= maxItems) return prev;
        const src = paths[Math.floor(Math.random() * paths.length)];
        const direction = Math.random() < 0.5 ? "left" : "right";
        const top = Math.random() * 70 + 10; // percent from top: 10% - 80%
        const size = (Math.floor(Math.random() * 80) + 40) * 2; // 40px - 120px
        const duration = Math.floor(Math.random() * 4000) + 4000; // 4s - 8s
        const spinDuration = Math.floor(Math.random() * 2000) + 1500; // 1.5s - 3.5s
        const id = Date.now() + Math.floor(Math.random() * 10000);
        const item: GifItem = { id, src, direction, top, size, duration, spinDuration };

        // schedule cleanup after animation
        setTimeout(() => {
          setItems((cur) => cur.filter((c) => c.id !== id));
        }, duration + 500);

        return [...prev, item];
      });
    }, spawnInterval);

    return () => clearInterval(interval);
  }, [paths, spawnInterval, maxItems]);

  return (
    <>
      {items.map((it) => (
        <div
          key={it.id}
          style={{
            position: "absolute",
            top: `${it.top}%`,
            left: it.direction === "left" ? "-200px" : undefined,
            right: it.direction === "right" ? "-200px" : undefined,
            zIndex: 90,
            pointerEvents: "none",
            // movement animation applied to wrapper
            animationName: it.direction === "left" ? "move-ltr" : "move-rtl",
            animationTimingFunction: "linear",
            animationFillMode: "forwards",
            animationDuration: `${it.duration}ms`,
            willChange: "transform",
          }}
        >
          <img
            src={it.src}
            alt="floating gif"
            style={{
              width: `${it.size}px`,
              height: "auto",
              display: "block",
              animation: `spin-360 ${it.spinDuration}ms linear infinite`,
            }}
          />
        </div>
      ))}
    </>
  );
}
