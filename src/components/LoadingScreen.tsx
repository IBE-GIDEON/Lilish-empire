"use client";

import { useEffect, useState } from "react";

interface LoadingScreenProps {
  /** Total time before fading out in ms (default: 2050) */
  duration?: number;
  /** Keep visible without auto-dismissing (used by Next.js loading.tsx) */
  indeterminate?: boolean;
  onFadeStart?: () => void;
  onComplete?: () => void;
}

const BRAND_WORDS = [
  { text: "Lilish", delayMs: 80 },
  { text: "Beauty", delayMs: 560 },
  { text: "Empire", delayMs: 1040 },
];

export default function LoadingScreen({
  duration = 2050,
  indeterminate = false,
  onFadeStart,
  onComplete,
}: LoadingScreenProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    if (indeterminate) return;

    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
      onFadeStart?.();
    }, duration);

    const unmountTimer = setTimeout(() => {
      setIsUnmounted(true);
      onComplete?.();
    }, duration + 550);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, [duration, indeterminate, onFadeStart, onComplete]);

  if (isUnmounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Lilish Beauty Empire"
      className={`fixed inset-0 z-50 flex h-[100dvh] w-full items-center justify-center overflow-hidden overscroll-none bg-black px-6 select-none will-change-[opacity] transition-opacity duration-500 ease-out ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <h1 className="font-cursive flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-5 gap-y-1 text-center text-[clamp(2.35rem,9.5vw,6.25rem)] font-normal leading-tight text-[#E01936]">
        {BRAND_WORDS.map(({ text, delayMs }) => (
          <span
            key={text}
            style={{ animationDelay: `${delayMs}ms` }}
            className="animate-cursive-word inline-block whitespace-nowrap px-1 py-1"
          >
            {text}
          </span>
        ))}
      </h1>
    </div>
  );
}
