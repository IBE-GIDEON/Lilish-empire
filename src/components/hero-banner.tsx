"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { FiArrowRight } from "react-icons/fi"

import { CATEGORY_TILES, categoryHref, HERO_SLIDES } from "@/lib/banners"
import { cn } from "@/lib/utils"

const ROTATE_MS = 4500

/**
 * Editorial hero for the home feed. Auto-rotates, pauses on hover, and only
 * the first slide is eager-loaded so it never competes with the product feed.
 */
export function HeroBanner() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % HERO_SLIDES.length)
    }, ROTATE_MS)

    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <section
      className="relative overflow-hidden bg-plum"
      // Pointer, not mouse: a phone never fires mouseenter, so the carousel
      // used to keep rotating under the reader's finger and the button they
      // were aiming at became a different one mid-tap.
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
      onPointerCancel={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured collections"
    >
      <div className="relative h-[300px] sm:h-[380px] md:h-[440px] lg:h-[520px] xl:h-[560px]">
        {HERO_SLIDES.map((slide, slideIndex) => (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0"
            )}
            aria-hidden={slideIndex !== index}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.image}
              alt={slide.title}
              loading={slideIndex === 0 ? "eager" : "lazy"}
              decoding={slideIndex === 0 ? "sync" : "async"}
              fetchPriority={slideIndex === 0 ? "high" : undefined}
              className="absolute inset-0 block h-full w-full object-cover object-[50%_40%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20"
            />
            <div className="absolute inset-0 flex items-end">
              <div className="mx-auto w-full max-w-[1280px] px-4 pb-6 sm:pb-8 md:px-6 lg:pb-12">
                <div className="flex flex-col [text-shadow:0_2px_12px_rgba(0,0,0,0.65)] lg:max-w-2xl">
                  <h2 className="text-[28px] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-[38px] md:text-[44px] lg:text-[54px]">
                    {slide.title}
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-5 text-white/85 sm:text-sm sm:leading-6 lg:text-base">
                    {slide.subtitle}
                  </p>
                  <Link
                    href={slide.href}
                    className="mt-4 sm:mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#C8102E] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-soft transition hover:bg-[#E01936] active:scale-[0.99]"
                  >
                    {slide.ctaLabel}
                    <FiArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-4 md:bottom-5 lg:bottom-6">
          <div className="mx-auto flex w-full max-w-[1280px] justify-end gap-2 px-4 md:px-6">
            {HERO_SLIDES.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.title}`}
                aria-current={slideIndex === index}
                onClick={() => setIndex(slideIndex)}
                className={cn(
                  "pointer-events-auto h-1.5 rounded-full transition-all",
                  // Same trap as the CTA: plain bg-white turns near-black in
                  // dark mode, so the active dot vanished against the photo.
                  slideIndex === index
                    ? "w-7 bg-[#FFFFFF]"
                    : "w-3 bg-white/45 hover:bg-white/70"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Horizontal category rail on mobile, even grid on desktop. */
export function CategoryRail() {
  return (
    <section aria-label="Shop by style">
      <div className="flex items-end justify-between gap-3 px-1">
        <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">
          Shop by style
        </h3>
        <Link href="/search" className="text-[13px] font-semibold text-rose">
          See all
        </Link>
      </div>

      {/* Stays a scroller at every width. It used to become a 5-column grid at
          lg, which pinned it to exactly five and wrapped a sixth onto a second
          row. The width below keeps five across on desktop — the rest scroll. */}
      <div className="scrollbar-none mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 sm:gap-3 md:gap-4 lg:gap-5">
        {CATEGORY_TILES.map((tile, index) => (
          <Link
            key={tile.id}
            href={categoryHref(tile)}
            className="group relative block w-[136px] shrink-0 snap-start overflow-hidden rounded-lg border border-border/50 bg-canvas shadow-soft sm:w-[168px] md:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/5)] xl:w-[calc((100%-6.25rem)/6)]"
          >
            <div className="relative w-full pb-[133.33%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tile.image}
                alt={tile.label}
                loading={index < 4 ? "eager" : "lazy"}
                decoding="async"
                className="absolute inset-0 block h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <p className="text-sm font-bold leading-tight text-white">
                {tile.label}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
