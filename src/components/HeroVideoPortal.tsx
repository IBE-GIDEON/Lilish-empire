"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

interface HeroClip {
  src: string;
  objectPosition: string;
  poster?: string;
}

const HERO_VIDEOS: HeroClip[] = [
  {
    src: "/videos/clip-1.mp4",
    objectPosition: "object-center",
    poster: "/videos/poster-1.jpg",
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

function ensureMobileAutoplayAttrs(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.playsInline = true;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");
}

export default function HeroVideoPortal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [preloadRest, setPreloadRest] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const transitioningRef = useRef(false);

  const playVideoSafely = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    ensureMobileAutoplayAttrs(video);
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Mobile Low Power Mode fallback is handled by the passive touchstart listener
      });
    }
  }, []);

  const goToNext = useCallback(() => {
    if (transitioningRef.current) return;
    transitioningRef.current = true;
    setActiveIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
  }, []);

  // Ensure every mounted <video> carries strict iOS/Android muted + playsInline attributes
  // and kick off playback on first touch/visibility return if iOS Low Power Mode paused it.
  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (video) ensureMobileAutoplayAttrs(video);
    });

    const resumeActive = () => {
      const current = videoRefs.current[activeIndex];
      if (current && current.paused) {
        playVideoSafely(current);
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") resumeActive();
    };

    window.addEventListener("touchstart", resumeActive, { passive: true, once: true });
    window.addEventListener("pointerdown", resumeActive, { passive: true, once: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("touchstart", resumeActive);
      window.removeEventListener("pointerdown", resumeActive);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [activeIndex, playVideoSafely]);

  useEffect(() => {
    transitioningRef.current = false;
    const activeVideo = videoRefs.current[activeIndex];

    if (activeVideo) {
      if (activeVideo.readyState >= 1) {
        try {
          activeVideo.currentTime = 0;
        } catch {
          // Ignore seek before buffer ready
        }
      }
      playVideoSafely(activeVideo);
    }

    // Pause inactive clips after crossfade completes so mobile GPUs decode only 1 video at a time
    const resetTimer = setTimeout(() => {
      videoRefs.current.forEach((video, idx) => {
        if (video && idx !== activeIndex) {
          video.pause();
          if (video.readyState >= 1) {
            try {
              video.currentTime = 0;
            } catch {
              // Ignore
            }
          }
        }
      });
    }, 850);

    return () => clearTimeout(resetTimer);
  }, [activeIndex, playVideoSafely]);

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-black">
      {/* Hardware-composited Full-Bleed Borderless 3-Video Series (zero CSS video filters for 60fps mobile) */}
      {HERO_VIDEOS.map((clip, idx) => {
        const isActive = idx === activeIndex;

        return (
          <video
            key={clip.src}
            ref={(el) => {
              videoRefs.current[idx] = el;
              if (el) ensureMobileAutoplayAttrs(el);
            }}
            src={clip.src}
            poster={clip.poster}
            muted
            playsInline
            autoPlay={idx === 0}
            preload={idx === 0 ? "auto" : preloadRest ? "auto" : "none"}
            onCanPlay={(e) => {
              if (idx === 0 && !preloadRest) {
                setPreloadRest(true);
              }
              if (isActive && e.currentTarget.paused) {
                playVideoSafely(e.currentTarget);
              }
            }}
            onEnded={isActive ? goToNext : undefined}
            aria-hidden={!isActive}
            className={`absolute inset-0 h-full w-full object-cover ${clip.objectPosition} transition-opacity duration-700 ease-out will-change-[opacity] ${
              isActive ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
            }`}
          />
        );
      })}

      {/* Static Hardware-Composited Dark Scrim (replaces costly per-frame CSS video filters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-black/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/65 via-black/20 to-black/70"
      />

      {/* Minimal Top Brand Mark */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-center pt-5 sm:pt-8 md:pt-10 px-4 sm:px-6">
        <Link
          href="/"
          className="font-cursive text-[clamp(1.7rem,5vw,2.65rem)] text-[#E01936] tracking-normal [text-shadow:0_4px_18px_rgba(0,0,0,0.95)] transition-opacity duration-300 hover:opacity-85"
        >
          Lilish Beauty Empire
        </Link>
      </header>

      {/* Center Minimal Luxury 2-Button Portal (no live backdrop-blur over video for zero mobile stutter) */}
      <section className="relative z-20 flex h-full w-full items-center justify-center px-5 py-20 sm:px-8">
        <div className="flex w-full max-w-[280px] flex-col items-center justify-center gap-3.5 sm:max-w-none sm:flex-row sm:gap-5">
          <Link
            href="/shop"
            prefetch
            className="inline-flex w-full sm:w-52 md:w-56 items-center justify-center rounded-[2px] bg-[#C8102E] border border-[#E01936]/90 px-7 sm:px-9 py-3.5 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] sm:tracking-[0.28em] text-white shadow-[0_14px_38px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:bg-[#E01936] active:scale-[0.99]"
          >
            Shop Now
          </Link>

          <Link
            href="/services"
            prefetch
            className="inline-flex w-full sm:w-52 md:w-56 items-center justify-center rounded-[2px] bg-black/75 border border-white/35 px-7 sm:px-9 py-3.5 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] sm:tracking-[0.28em] text-white/95 shadow-[0_14px_38px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:bg-[#C8102E] hover:border-[#E01936] hover:text-white active:scale-[0.99]"
          >
            See Services
          </Link>
        </div>
      </section>
    </main>
  );
}
