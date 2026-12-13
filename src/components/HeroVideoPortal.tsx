"use client";

import { memo, useCallback, useEffect, useRef } from "react";
import Link from "next/link";

const HERO_VIDEO_ID = "lilish-hero-video";

/**
 * Rendered as raw HTML so iOS Safari, Chrome iOS, Android Chrome, and in-app
 * WebViews (WhatsApp/Instagram) receive exact lowercase native attributes
 * (`autoplay loop muted playsinline webkit-playsinline="true"`) at byte 0 of
 * HTML parse—before React hydrates—and React.memo guarantees React NEVER
 * re-renders or mutates the <video> node while the loader fades out.
 */
const RAW_HERO_VIDEO_HTML = `<video id="${HERO_VIDEO_ID}" autoplay loop muted playsinline webkit-playsinline="true" x5-playsinline="true" x5-video-player-type="h5" disablepictureinpicture preload="auto" poster="/videos/poster-1.jpg" class="absolute inset-0 z-[1] h-full w-full object-cover object-center"><source src="/videos/hero-reel.mp4" type="video/mp4" /></video>`;

const StaticHeroVideo = memo(function StaticHeroVideo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1]"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: RAW_HERO_VIDEO_HTML }}
    />
  );
});

export default function HeroVideoPortal({
  playTrigger = 0,
}: {
  /** Incremented when the loader starts fading out and unmounts */
  playTrigger?: number;
}) {
  const playInFlightRef = useRef(false);

  const ensurePlaying = useCallback(() => {
    const video = document.getElementById(
      HERO_VIDEO_ID
    ) as HTMLVideoElement | null;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;

    if (!video.paused && !video.ended && video.readyState >= 2) {
      return;
    }

    if (video.networkState === 0 && video.readyState === 0) {
      video.load();
    }

    if (playInFlightRef.current) return;
    playInFlightRef.current = true;

    try {
      const result = video.play();
      if (result && typeof result.then === "function") {
        result
          .catch(() => {
            // Will retry on canplay, loader fade-out, interval, visibilitychange, or first touch
          })
          .finally(() => {
            playInFlightRef.current = false;
          });
      } else {
        playInFlightRef.current = false;
      }
    } catch {
      playInFlightRef.current = false;
    }
  }, []);

  // Kick playback immediately when LoadingScreen fades out and finishes
  useEffect(() => {
    ensurePlaying();
    const raf = window.requestAnimationFrame(ensurePlaying);
    const t1 = window.setTimeout(ensurePlaying, 200);
    const t2 = window.setTimeout(ensurePlaying, 600);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [ensurePlaying, playTrigger]);

  // Attach native media readiness + persistent mobile unlock listeners
  useEffect(() => {
    const video = document.getElementById(
      HERO_VIDEO_ID
    ) as HTMLVideoElement | null;

    const onMediaReady = () => ensurePlaying();

    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.addEventListener("loadedmetadata", onMediaReady);
      video.addEventListener("loadeddata", onMediaReady);
      video.addEventListener("canplay", onMediaReady);
      video.addEventListener("canplaythrough", onMediaReady);
    }

    // Retry every 350ms for up to 7s (handles slow 3G/4G buffering right after loader)
    let checks = 0;
    const poll = window.setInterval(() => {
      checks += 1;
      const el = document.getElementById(
        HERO_VIDEO_ID
      ) as HTMLVideoElement | null;
      if (!el || (!el.paused && el.currentTime > 0) || checks >= 20) {
        window.clearInterval(poll);
        return;
      }
      ensurePlaying();
    }, 350);

    const onUserGesture = () => {
      const el = document.getElementById(
        HERO_VIDEO_ID
      ) as HTMLVideoElement | null;
      if (el && el.paused) {
        ensurePlaying();
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        onUserGesture();
      }
    };

    window.addEventListener("touchstart", onUserGesture, { passive: true, capture: true });
    window.addEventListener("touchend", onUserGesture, { passive: true, capture: true });
    window.addEventListener("pointerdown", onUserGesture, { passive: true, capture: true });
    window.addEventListener("click", onUserGesture, { passive: true, capture: true });
    window.addEventListener("scroll", onUserGesture, { passive: true, capture: true });
    window.addEventListener("pageshow", onUserGesture);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(poll);
      if (video) {
        video.removeEventListener("loadedmetadata", onMediaReady);
        video.removeEventListener("loadeddata", onMediaReady);
        video.removeEventListener("canplay", onMediaReady);
        video.removeEventListener("canplaythrough", onMediaReady);
      }
      window.removeEventListener("touchstart", onUserGesture, { capture: true });
      window.removeEventListener("touchend", onUserGesture, { capture: true });
      window.removeEventListener("pointerdown", onUserGesture, { capture: true });
      window.removeEventListener("click", onUserGesture, { capture: true });
      window.removeEventListener("scroll", onUserGesture, { capture: true });
      window.removeEventListener("pageshow", onUserGesture);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ensurePlaying]);

  return (
    <main className="fixed inset-0 h-[100dvh] w-full overflow-hidden overscroll-none bg-black select-none">
      {/* Persistent first-frame poster backdrop so mobile never flashes black */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/videos/poster-1.jpg"
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        className="pointer-events-none absolute inset-0 z-0 block h-full w-full object-cover object-center"
      />

      {/* Memoized raw-HTML single looping video (all 3 clips crossfaded, zero JS src swaps) */}
      <StaticHeroVideo />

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
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-center px-4 pt-[calc(env(safe-area-inset-top)+20px)] sm:px-6 sm:pt-[calc(env(safe-area-inset-top)+32px)] md:pt-10">
        <Link
          href="/"
          className="font-cursive text-[clamp(1.7rem,5vw,2.65rem)] tracking-normal text-[#E01936] [text-shadow:0_4px_18px_rgba(0,0,0,0.95)] transition-opacity duration-300 hover:opacity-85"
        >
          Lilish Beauty Empire
        </Link>
      </header>

      {/* Center Minimal Luxury 2-Button Portal */}
      <section className="relative z-20 flex h-full w-full items-center justify-center px-5 pb-[calc(env(safe-area-inset-bottom)+64px)] pt-[calc(env(safe-area-inset-top)+64px)] sm:px-8">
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
