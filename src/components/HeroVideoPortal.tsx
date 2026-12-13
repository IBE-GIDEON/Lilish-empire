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

function applyMobileAutoplayAttrs(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.setAttribute("muted", "");
  video.setAttribute("autoplay", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");
  video.setAttribute("x5-playsinline", "true");
  video.setAttribute("disablepictureinpicture", "true");
}

export default function HeroVideoPortal({
  playTrigger = 0,
}: {
  /** Incremented when the loading screen starts fading / unmounts to guarantee mobile resume */
  playTrigger?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasMountedClipRef = useRef(false);
  const transitioningRef = useRef(false);

  const attemptPlay = useCallback((video?: HTMLVideoElement | null) => {
    const el = video ?? videoRef.current;
    if (!el) return;
    applyMobileAutoplayAttrs(el);
    if (!el.paused && el.readyState >= 2) {
      return;
    }
    const promise = el.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(() => {
        // Will retry on canplay, loader fade-out, visibilitychange, or first touch
      });
    }
  }, []);

  const advanceClip = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;
    setActiveIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  }, []);

  // Trigger play on initial mount and whenever LoadingScreen fades/unmounts
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    attemptPlay(el);
    const raf = window.requestAnimationFrame(() => attemptPlay(el));
    const retry = window.setTimeout(() => attemptPlay(el), 350);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(retry);
    };
  }, [attemptPlay, playTrigger]);

  // Single-decoder clip switcher: only 1 H.264 hardware decoder is EVER active on mobile
  useEffect(() => {
    transitioningRef.current = false;
    const el = videoRef.current;
    if (!el) return;

    if (!hasMountedClipRef.current) {
      hasMountedClipRef.current = true;
      attemptPlay(el);
      return;
    }

    applyMobileAutoplayAttrs(el);
    el.load();
    attemptPlay(el);
  }, [activeIndex, attemptPlay]);

  // Persistent mobile fallback (e.g. iOS Low Power Mode): stays active until playback actually starts
  useEffect(() => {
    const resumeIfPaused = () => {
      const el = videoRef.current;
      if (!el) return;
      if (el.paused) {
        attemptPlay(el);
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        resumeIfPaused();
      }
    };

    window.addEventListener("touchstart", resumeIfPaused, { passive: true });
    window.addEventListener("pointerdown", resumeIfPaused, { passive: true });
    window.addEventListener("click", resumeIfPaused, { passive: true });
    window.addEventListener("pageshow", resumeIfPaused);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("touchstart", resumeIfPaused);
      window.removeEventListener("pointerdown", resumeIfPaused);
      window.removeEventListener("click", resumeIfPaused);
      window.removeEventListener("pageshow", resumeIfPaused);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [attemptPlay]);

  const currentClip = HERO_VIDEOS[activeIndex];

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-black">
      {/* Persistent first-frame poster backdrop so mobile never flashes black before/between clips */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/videos/poster-1.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        className="pointer-events-none absolute inset-0 z-0 block h-full w-full object-cover object-center"
      />

      {/* Single Hardware-Decoded Full-Bleed Video Element (mod-16 H.264 Baseline 3.1, zero audio) */}
      <video
        ref={(el) => {
          videoRef.current = el;
          if (el) applyMobileAutoplayAttrs(el);
        }}
        src={currentClip.src}
        poster="/videos/poster-1.jpg"
        muted
        autoPlay
        playsInline
        preload="auto"
        disablePictureInPicture
        onLoadedMetadata={(e) => attemptPlay(e.currentTarget)}
        onLoadedData={(e) => attemptPlay(e.currentTarget)}
        onCanPlay={(e) => attemptPlay(e.currentTarget)}
        onEnded={advanceClip}
        onError={advanceClip}
        className={`absolute inset-0 z-[1] h-full w-full object-cover ${currentClip.objectPosition}`}
      />

      {/* Static Dark Scrim for Button Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-black/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/65 via-black/20 to-black/70"
      />

      {/* Minimal Top Brand Mark */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-center px-4 pt-5 sm:px-6 sm:pt-8 md:pt-10">
        <Link
          href="/"
          className="font-cursive text-[clamp(1.7rem,5vw,2.65rem)] tracking-normal text-[#E01936] [text-shadow:0_4px_18px_rgba(0,0,0,0.95)] transition-opacity duration-300 hover:opacity-85"
        >
          Lilish Beauty Empire
        </Link>
      </header>

      {/* Center Minimal Luxury 2-Button Portal */}
      <section className="relative z-20 flex h-full w-full items-center justify-center px-5 py-20 sm:px-8">
        <div className="flex w-full max-w-[280px] flex-col items-center justify-center gap-3.5 sm:max-w-none sm:flex-row sm:gap-5">
          <Link
            href="/shop"
            prefetch
            className="inline-flex w-full items-center justify-center rounded-[2px] border border-[#E01936]/90 bg-[#C8102E] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.26em] text-white shadow-[0_14px_38px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:bg-[#E01936] active:scale-[0.99] sm:w-52 sm:px-9 sm:py-4 sm:text-xs sm:tracking-[0.28em] md:w-56"
          >
            Shop Now
          </Link>

          <Link
            href="/services"
            prefetch
            className="inline-flex w-full items-center justify-center rounded-[2px] border border-white/35 bg-black/75 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.26em] text-white/95 shadow-[0_14px_38px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:border-[#E01936] hover:bg-[#C8102E] hover:text-white active:scale-[0.99] sm:w-52 sm:px-9 sm:py-4 sm:text-xs sm:tracking-[0.28em] md:w-56"
          >
            See Services
          </Link>
        </div>
      </section>
    </main>
  );
}
