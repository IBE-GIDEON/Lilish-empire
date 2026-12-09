"use client"

import { cn } from "@/lib/utils"

/**
 * Lilish Beauty Empire monogram emblem ("L" in cursive crimson/obsidian).
 */
export function BrandLogo({
  className,
  tone = "ink"
}: {
  className?: string
  tone?: "ink" | "light"
}) {
  return (
    <span
      aria-label="Lilish Beauty Empire"
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-full border font-cursive text-xl leading-none select-none",
        tone === "light"
          ? "border-[#E01936]/70 bg-black text-[#E01936]"
          : "border-[#C8102E]/40 bg-[#16050A] text-[#E01936]",
        className
      )}
    >
      L
    </span>
  )
}

/**
 * Lilish Beauty Empire cursive wordmark lockup for headers, footers, and auth.
 */
export function BrandLockup({
  className,
  tone = "ink"
}: {
  className?: string
  tone?: "ink" | "light"
  priority?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-cursive whitespace-nowrap leading-none tracking-normal select-none",
        tone === "light" ? "text-[#E01936]" : "text-[#C8102E]",
        className ? className : "text-3xl"
      )}
      style={{ fontSize: "clamp(1.25rem, 4.6vw, 2.0rem)" }}
    >
      Lilish Beauty Empire
    </span>
  )
}
