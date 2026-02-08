"use client";

import React from "react";
import ConfettiRain from "./ConfettiRain";
import TextPop from "./TextPop";
import SpinningGifs from "./SpinningGifs";

export default function YesScreen({ onClose }: { onClose: () => void }) {
  return (
    <main
      className="yes-screen text-center"
      role="region"
      aria-label="Yes screen"
      style={{ position: "relative", width: "100%", height: "100vh" }}
    >
      {/* continuous confetti behind the content */}
      <ConfettiRain />

      {/* floating spinning gifs (entering from both sides) */}
      <SpinningGifs
        paths={[
          "/yippee-cat.gif",
          "/sappy-sappy-seals.gif",
          "/cat.gif",
          "/nub-cat-nub.gif",
          "/kiss-lip-kiss.gif",
        ]}
        spawnInterval={700}
        maxItems={10}
      />
      <SpinningGifs
        paths={[
          "donkey-kong-country-ohh-banana.gif"
        ]}
        spawnInterval={2000}
        maxItems={10}
      />
      <SpinningGifs
        paths={[
          "baby-yellow.gif"
        ]}
        spawnInterval={5000}
        maxItems={2}
      />

      {/* centered card in front of confetti but behind TextPop */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 100,
          backgroundColor: "rgba(255, 255, 255, 0.7)",
          padding: "3rem",
          borderRadius: "1rem",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          maxWidth: "500px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
          I LOVE YOU!
        </h1>
        <p style={{ marginBottom: "0.25rem", fontWeight: 700 }}>
          IM SO EXCITED TO SPEND VALENTINES WITH YOU
        </p>
      </div>

      <TextPop
        text="YIPPEE!"
        interval={500}
        popDuration={1000}
        maxItems={80}
        randomColor
      />
    </main>
  );
}
