"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

type Props = {
  open: boolean;
  onClose: () => void;
  duration?: number; // seconds
};

export default function NoModal({ open, onClose, duration = 5 }: Props) {
  const [seconds, setSeconds] = useState<number>(duration);
  const timerRef = useRef<number | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) {
      setSeconds(duration);
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    // start countdown
    setSeconds(duration);
    timerRef.current = window.setInterval(() => {
      setSeconds((s) => s - 1);
    }, 1000);

    // focus for accessibility
    btnRef.current?.focus();

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [open, duration]);

  useEffect(() => {
    if (!open) return;
    if (seconds <= 0) {
      // stop timer and close
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      onClose();
    }
  }, [seconds, open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Surprise modal"
    >
      <div className="no-modal">
        <p className="no-modal-message">How did you click this??? too bad...</p>
        <div className="no-modal-media">
          <Image
            src="/cat-blep.gif"
            alt="Cat blep"
            width={220}
            height={220}
            className="no-modal-image"
            priority
          />
        </div>
        <button
          ref={btnRef}
          className="no-modal-close"
          onClick={() => {
            if (timerRef.current) {
              window.clearInterval(timerRef.current);
              timerRef.current = null;
            }
            onClose();
          }}
        >
          {seconds > 0 ? `Exit (${seconds})` : "Exit"}
        </button>
      </div>
    </div>
  );
}
