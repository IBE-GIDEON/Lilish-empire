"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

type RemoteImageProps = {
  src: string | undefined | null
  alt: string
  sizes?: string
  /** Extra classes merged on top of the default full-bleed cover styles. */
  className?: string
  priority?: boolean
}

const FALLBACK_IMAGE = "/banners/lilish-hero-hair.jpg"

/**
 * Direct static/remote <img> renderer.
 *
 * All local storefront photos in /public/banners are already compressed JPEGs
 * (48–162 KB), so serving them directly avoids /_next/image serverless AVIF
 * transcoding failures, Vercel image optimization limits, and mobile WebView
 * blank-image glitches.
 */
export function RemoteImage({
  src,
  alt,
  className,
  priority
}: RemoteImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (!src) return null

  const activeSrc = failedSrc === src ? FALLBACK_IMAGE : src

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={activeSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => {
        if (failedSrc !== src && src !== FALLBACK_IMAGE) {
          setFailedSrc(src)
        }
      }}
      className={cn("block h-full w-full object-cover", className)}
    />
  )
}
