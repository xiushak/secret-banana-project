"use client";

import Image from "next/image";
import { useRef, useState, useMemo, useEffect } from "react";
import NoModal from "./components/NoModal";
import YesScreen from "./components/YesScreen";
import ConfettiBurst from "./components/ConfettiBurst";
import TextPop from "./components/TextPop";

export default function Home() {
  const colorPalettes = [
    ["#ffd1e8", "#ff6e9b", "#ff4d79"],
    ["#cfefff", "#7ad7ff", "#2fb8ff"],
    ["#fff3b0", "#ffb3c6", "#ff7ab6"],
    ["#fde2ff", "#ffc9e3", "#ff9acb"],
    ["#ffe8d6", "#ffb28a", "#ff8a6b"],
  ];

  const [items, setItems] = useState<any[]>([]);
  const [state, setState] = useState<"closed" | "opened" | "yes" | "celebrate">(
    "closed",
  );
  const opened = state !== "closed";

  // flowers to rain on the envelope screen (only when closed)
  const flowers = useMemo(() => {
    if (state === "opened") return [];

    const palettes = [
      { petal: "#EA7693", center: "#FBF8EC" },
      { petal: "#57AAE0", center: "#FBF8EC" },
      { petal: "#AC6994", center: "#FBF8EC" },
      { petal: "#DA6001", center: "#FBF8EC" },
      { petal: "#C38BC8", center: "#C1D374" },
      { petal: "#F15350", center: "#FBF8EC" },
      { petal: "#5963B1", center: "#FBF8EC" },
      { petal: "#FFE9E9", center: "#C3653B" },
    ];
    const count = 20;
    return Array.from({ length: count }).map((_, i) => {
      const size = Math.floor(18 + Math.random() * 30); // px
      const left = Math.random() * 100; // percent
      const delay = (Math.random() * -20).toFixed(2) + "s";
      const duration = (6 + Math.random() * 12).toFixed(2) + "s";
      const spin = (3 + Math.random() * 8).toFixed(2) + "s";
      const sway = `${(Math.random() * 120 - 60).toFixed(2)}px`;
      const palette = palettes[Math.floor(Math.random() * palettes.length)];
      const zindex = Math.floor(Math.random() * 10) + 1;
      return {
        id: `f-${i}`,
        size,
        left,
        delay,
        duration,
        spin,
        sway,
        color: palette,
        zindex,
      };
    });
  }, [state]);

  useEffect(() => {
    // generate decorations only after the envelope screen is opened
    if (!opened) {
      setItems([]);
      return;
    }

    const generatedItems = Array.from({ length: 36 }).map((_, i) => {
      const isBalloon = i % 3 === 0;
      const size = Math.floor(18 + Math.random() * 64); // px
      const left = `${Math.random() * 92 + 4}%`;
      const top = `${Math.random() * 92 + 4}%`;
      const duration = (6 + Math.random() * 8).toFixed(2);
      const delay = (-Math.random() * 6).toFixed(2);
      const palette = colorPalettes[i % colorPalettes.length];
      const background = `linear-gradient(135deg, ${palette[0]} 0%, ${palette[1]} 100%)`;
      const color = palette[2];
      const rise = `${Math.floor(18 + Math.random() * 48)}vh`;
      const sway = `${(Math.random() * 60 - 30).toFixed(2)}px`;
      return {
        id: i,
        type: isBalloon ? "balloon" : "heart",
        size,
        left,
        top,
        duration,
        delay,
        background,
        color,
        rise,
        sway,
      };
    });
    setItems(generatedItems);
  }, [opened]);

  const buttonsRef = useRef<HTMLDivElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const [noPos, setNoPos] = useState({ left: "65%", top: "50%" });
  const [noFixed, setNoFixed] = useState(false);
  const [noSize, setNoSize] = useState({ w: 0, h: 0 });

  // ref for the silly image wrapper so we can position confetti from its bottom
  const sillyRef = useRef<HTMLDivElement | null>(null);
  const [confettiOrigin, setConfettiOrigin] = useState<{
    left: number;
    top: number;
  } | null>(null);

  function moveNo(e: any) {
    // disable on small screens
    if (typeof window !== "undefined" && window.innerWidth < 640) return;

    const cursorX = e?.clientX ?? window.innerWidth / 2;
    const cursorY = e?.clientY ?? window.innerHeight / 2;

    // On first move, pin the button to its current viewport coordinates so it can be taken out of flow
    if (!noFixed) {
      const rect = noBtnRef.current?.getBoundingClientRect();
      if (rect) {
        setNoSize({ w: rect.width, h: rect.height });
        setNoPos({ left: `${rect.left}px`, top: `${rect.top}px` });
      } else {
        setNoPos({
          left: `${window.innerWidth / 2}px`,
          top: `${window.innerHeight / 2}px`,
        });
      }
      setNoFixed(true);
    }

    const padding_x = 200; // avoid edges of viewport
    const padding_y = 100;
    const tries = 48;
    let x = 0;
    let y = 0;
    for (let i = 0; i < tries; i++) {
      x = Math.floor(
        padding_x + Math.random() * (window.innerWidth - padding_x * 2),
      );
      y = Math.floor(
        padding_y + Math.random() * (window.innerHeight - padding_y * 2),
      );
      const dist = Math.hypot(x - cursorX, y - cursorY);
      if (dist > 200) break;
    }

    // set position in viewport (use fixed positioning)
    setNoPos({ left: `${x}px`, top: `${y}px` });
  }

  useEffect(() => {
    // auto-transition from celebrate -> yes after 2s
    if (state !== "celebrate") return;
    const t = setTimeout(() => {
      setConfettiOrigin(null);
      setState("yes");
    }, 2000);
    return () => clearTimeout(t);
  }, [state]);

  const envelopeScreen = (
    <main
      className="envelope-screen"
      role="region"
      aria-label="Envelope intro"
      onClick={() => setState("opened")}
    >
      {/* raining flowers */}
      {flowers.map((f) => (
        <div
          key={f.id}
          className="flower"
          aria-hidden
          style={
            {
              zIndex: f.zindex,
              left: `${f.left}%`,
              // css variables for animation
              ["--size" as any]: `${f.size}px`,
              ["--dur" as any]: f.duration,
              ["--delay" as any]: f.delay,
              ["--spin" as any]: f.spin,
              ["--sway" as any]: f.sway,
            } as any
          }
        >
          <div className="flower-inner">
            <svg
              width={f.size}
              height={f.size}
              viewBox="0 0 51 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M44.8803 17.3801C46.8008 23.1417 35.549 28.2665 35.549 28.2665C35.549 28.2665 37.9595 32.699 37.1042 35.265C36.2489 37.831 33.3587 39.6101 30.1059 39.153C26.9092 38.7038 25.4401 32.9322 25.4401 32.9322C25.4401 32.9322 25.5514 41.9389 19.9969 42.2634C17.6 42.4035 15.3313 40.7082 13.7761 39.153C11.0268 36.4038 11.4434 32.1546 11.4434 32.1546C11.4434 32.1546 6 29.8217 6 25.9337C6 20.7623 16.1089 17.38 16.1089 17.38C16.1089 17.38 14.9941 10.6021 17.6641 8.04875C20.1178 5.70217 22.9266 5.65937 26.2177 6.49354C30.5938 7.60271 33.9938 15.0472 33.9938 15.0472C33.9938 15.0472 43.325 12.7145 44.8803 17.3801Z"
                fill={f.color.petal}
                stroke={f.color.petal}
                strokeWidth="11.2164"
                strokeLinecap="round"
              />
              <circle cx="23.5" cy="24.5" r="3.5" fill={f.color.center} />
            </svg>
          </div>
        </div>
      ))}

      <div className="envelope-visual">
        <h1 className="envelope-title">For: Anna Banana</h1>
      </div>

      <div
        className="envelope-cta"
        role="button"
        tabIndex={0}
        onClick={() => setState("opened")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setState("opened");
        }}
        aria-label="Open envelope"
      >
        <div className="envelope-copy" role="img" aria-label="Open envelope">
          ❤
        </div>
      </div>
    </main>
  );

  const [noPressed, setNoPressed] = useState(false);
  const mainScreen = (
    <main className="valentine">
      <TextPop text="PLEASE" />
      {/* floating decorations (many balloons & hearts) */}
      <div className="decor-floating" aria-hidden>
        {items.map((item) =>
          item.type === "heart" ? (
            <div
              key={item.id}
              className="decor-item heart"
              style={
                {
                  left: item.left,
                  top: item.top,
                  ["--size"]: `${item.size}px`,
                  ["--dur"]: `${item.duration}s`,
                  ["--delay"]: `${item.delay}s`,
                  ["--rise"]: item.rise,
                  ["--sway"]: item.sway,
                  color: item.color,
                } as any
              }
            >
              ❤
            </div>
          ) : (
            <div
              key={item.id}
              className="decor-item balloon"
              style={
                {
                  left: item.left,
                  top: item.top,
                  ["--size"]: `${item.size}px`,
                  ["--dur"]: `${item.duration}s`,
                  ["--delay"]: `${item.delay}s`,
                  ["--rise"]: item.rise,
                  ["--sway"]: item.sway,
                  background: item.background,
                } as any
              }
            ></div>
          ),
        )}
      </div>

      {/* main content */}
      <section className="center z-10">
        <h1>Will You Be My Valentine?</h1>
        <div ref={sillyRef} className="silly-wrap">
          <Image
            src="/silly-silly-guy.gif"
            alt="Silly guy"
            width={320}
            height={320}
            className="silly"
            priority
            unoptimized
          />
        </div>
        <div ref={buttonsRef} className="buttons">
          <button
            className="btn yes"
            onClick={() => {
              // compute bottom-center of the silly image as origin
              const rect = sillyRef.current?.getBoundingClientRect();
              if (rect) {
                setConfettiOrigin({
                  left: rect.left + rect.width / 2,
                  top: rect.top + rect.height,
                });
              } else if (typeof window !== "undefined") {
                setConfettiOrigin({
                  left: window.innerWidth / 2,
                  top: window.innerHeight / 2,
                });
              }
              setState("celebrate");
            }}
          >
            Yes
          </button>

          {noFixed && (
            <div
              className="no-placeholder"
              style={{ width: `${noSize.w}px`, height: `${noSize.h}px` }}
            />
          )}

          <button
            ref={noBtnRef}
            className="btn maybe z-100"
            style={{
              position:
                noFixed &&
                typeof window !== "undefined" &&
                window.innerWidth >= 640
                  ? "fixed"
                  : "static",
              left: noPos.left,
              top: noPos.top,
              zIndex: 60,
            }}
            onMouseEnter={moveNo}
            onMouseMove={moveNo}
            onFocus={moveNo}
            onClick={() => setNoPressed(true)}
            aria-label="No"
          >
            No
          </button>
        </div>
      </section>

      {/* confetti */}
      {state === "celebrate" && confettiOrigin && (
        <ConfettiBurst
          origin={confettiOrigin}
          duration={1700}
          onComplete={() => {
            // clear origin and switch to the Yes screen after the burst
            setConfettiOrigin(null);
            setState("yes");
          }}
        />
      )}

      {/* modal shown when No is pressed */}
      <NoModal
        open={noPressed}
        duration={5}
        onClose={() => setNoPressed(false)}
      />
    </main>
  );

  if (state === "yes") return <YesScreen onClose={() => setState("opened")} />;
  return opened ? mainScreen : envelopeScreen;
}
