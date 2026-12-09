"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

interface HeroClip {
  src: string;
  objectPosition: string;
}

const HERO_VIDEOS: HeroClip[] = [
  {
    src: "/videos/clip-1.mp4",
    objectPosition: "object-center",
  },
  {
    src: "/videos/clip-2.mp4",
    objectPosition: "object-[center_28%]",
  },
  {
    src: "/videos/clip-3.mp4",
    objectPosition: "object-center",
  },
];

export default function HeroVideoPortal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const transitioningRef = useRef(false);

  const goToNext = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;
    setActiveIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  }, []);

  useEffect(() => {
    transitioningRef.current = false;
    const activeVideo = videoRefs.current[activeIndex];

    if (activeVideo) {
      activeVideo.currentTime = 0;
      activeVideo.play().catch(() => {});
    }

    const resetTimer = setTimeout(() => {
      videoRefs.current.forEach((video, idx) => {
        if (video && idx !== activeIndex) {
          video.pause();
          video.currentTime = 0;
        }
      });
    }, 1050);

    return () => clearTimeout(resetTimer);
  }, [activeIndex]);

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-black">
      {/* True 100% Edge-to-Edge Full-Bleed Borderless 3-Video Series (elegantly dimmed for focus) */}
      {HERO_VIDEOS.map((clip, idx) => {
        const isActive = idx === activeIndex;

        return (
          <video
            key={clip.src}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={clip.src}
            muted
            playsInline
            autoPlay={idx === 0}
            preload="auto"
            onEnded={isActive ? goToNext : undefined}
            aria-hidden={!isActive}
            className={`absolute inset-0 h-full w-full object-cover ${clip.objectPosition} brightness-[0.55] contrast-[1.06] saturate-[0.92] transform-gpu transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          />
        );
      })}

      {/* Atmospheric Dark Scrim & Soft Vignette — keeps focus effortlessly on the brand & buttons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-black/35 to-black/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.12)_55%,rgba(0,0,0,0.55)_100%)]"
      />

      {/* Minimal Top Brand Mark */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-center pt-8 sm:pt-10 px-6">
        <Link
          href="/"
          className="font-cursive text-3xl sm:text-[2.5rem] text-[#E01936] tracking-normal drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] transition-opacity duration-300 hover:opacity-85"
        >
          Lilish Beauty Empire
        </Link>
      </header>

      {/* Center Minimal Luxury 2-Button Portal */}
      <section className="relative z-20 flex h-full w-full items-center justify-center px-7">
        <div className="flex w-full max-w-[300px] flex-col items-center justify-center gap-3.5 sm:max-w-none sm:flex-row sm:gap-5">
          <Link
            href="/shop"
            className="group relative inline-flex w-full sm:w-56 items-center justify-center overflow-hidden rounded-[2px] bg-[#C8102E] border border-[#E01936]/90 px-9 py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-white shadow-[0_14px_38px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out hover:-translate-y-[1px] hover:bg-[#E01936] hover:border-[#FF2E4C]/70 hover:shadow-[0_16px_44px_rgba(224,25,54,0.32)] active:translate-y-0 active:scale-[0.99]"
          >
            <span>Shop Now</span>
          </Link>

          <Link
            href="/services"
            className="group relative inline-flex w-full sm:w-56 items-center justify-center overflow-hidden rounded-[2px] bg-black/65 backdrop-blur-md border border-white/35 px-9 py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-white/95 shadow-[0_14px_38px_rgba(0,0,0,0.55)] transition-all duration-300 ease-out hover:-translate-y-[1px] hover:bg-[#C8102E] hover:border-[#E01936] hover:text-white hover:shadow-[0_16px_44px_rgba(224,25,54,0.28)] active:translate-y-0 active:scale-[0.99]"
          >
            <span>See Services</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
