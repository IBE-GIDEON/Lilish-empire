"use client"

import dynamic from "next/dynamic"
import type { PropsWithChildren } from "react"

import { BottomNav } from "@/components/bottom-nav"
import { DesktopNav } from "@/components/desktop-nav"
import { FloatingWhatsApp } from "@/components/floating-whatsapp"
import { SiteFooter } from "@/components/site-footer"

const OfflineBanner = dynamic(
  () => import("@/components/offline-banner").then((m) => m.OfflineBanner),
  { ssr: false, loading: () => null }
)

const GlobalCart = dynamic(
  () => import("@/components/global-cart").then((m) => m.GlobalCart),
  { ssr: false }
)

/**
 * Fully fluid shell across every viewport:
 * - Mobile (< 768px): full-width app layout with sticky bottom nav
 * - Tablet & Desktop (>= 768px): full-width storefront with sticky top nav & footer
 */
export function MobileShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-app">
      <div className="flex min-h-[100dvh] w-full flex-col bg-canvas">
        <DesktopNav />
        <OfflineBanner />
        <GlobalCart />
        <FloatingWhatsApp />
        <main className="min-h-0 flex-1 w-full pb-[calc(env(safe-area-inset-bottom)+84px)] md:pb-0">
          {children}
        </main>
        <SiteFooter />
        <BottomNav />
      </div>
    </div>
  )
}
