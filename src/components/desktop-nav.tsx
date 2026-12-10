"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FiHome, FiPackage, FiScissors, FiSearch, FiShoppingBag, FiUser } from "react-icons/fi"

import { BrandLockup } from "@/components/brand-logo"
import { useAuth } from "@/components/providers/auth-provider"
import { Avatar } from "@/components/ui"
import { canOpenStore } from "@/lib/feature-flags"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "/shop", label: "Shop", icon: FiHome },
  { href: "/search", label: "Search", icon: FiSearch },
  { href: "/orders", label: "Orders", icon: FiPackage },
  { href: "/services", label: "Services", icon: FiScissors }
]

export function DesktopNav() {
  const pathname = usePathname()
  const { profile, vendorProfile } = useAuth()
  const showStoreLink = canOpenStore({
    email: profile?.email,
    hasStore: Boolean(vendorProfile)
  })

  return (
    <header className="sticky top-0 z-40 hidden border-b border-white/10 bg-[#070708]/95 md:block">
      <div className="mx-auto flex h-[68px] w-full max-w-[1280px] items-center gap-3 px-4 lg:h-[72px] lg:gap-6 lg:px-6">
        <Link href="/shop" aria-label="Lilish Beauty Empire — shop home" className="shrink-0">
          <BrandLockup tone="light" priority />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-0.5 lg:gap-1">
          {LINKS.map((link) => {
            const active =
              link.href === "/shop"
                ? pathname === "/shop"
                : pathname.startsWith(link.href)
            const Icon = link.icon

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition lg:gap-2 lg:px-4 lg:py-2.5 lg:text-sm",
                  active
                    ? "bg-white/10 text-white"
                    : "text-muted hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon aria-hidden="true" className="shrink-0" />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:gap-3">
          <span className="hidden items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white/75 xl:inline-flex">
            ₦ NGN · Port Harcourt
          </span>

          {profile ? (
            <>
              {showStoreLink ? (
                <Link
                  href={vendorProfile ? "/seller/products" : "/onboarding/seller"}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-white/30 hover:text-white lg:px-4 lg:py-2.5 lg:text-sm"
                >
                  <FiShoppingBag aria-hidden="true" />
                  <span className="hidden lg:inline">
                    {vendorProfile ? "Manage store" : "Start selling"}
                  </span>
                </Link>
              ) : null}
              <Link
                href="/profile"
                aria-label="Open profile"
                className="rounded-full ring-1 ring-white/15 transition hover:ring-white/35"
              >
                <Avatar
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-9 w-9 lg:h-10 lg:w-10"
                />
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/5 hover:text-white lg:gap-2 lg:px-4 lg:py-2.5 lg:text-sm"
              >
                <FiUser aria-hidden="true" />
                <span>Sign in</span>
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center rounded-full bg-[#C8102E] px-4 py-2 text-xs font-semibold text-white shadow-soft transition hover:bg-[#E01936] lg:px-5 lg:py-2.5 lg:text-sm"
              >
                <span className="hidden lg:inline">Create account</span>
                <span className="lg:hidden">Join</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
