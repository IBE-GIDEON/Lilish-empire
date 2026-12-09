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
    <header className="sticky top-0 z-40 hidden border-b border-white/10 bg-[#070708]/90 backdrop-blur-xl lg:block">
      <div className="mx-auto flex h-[72px] w-full max-w-[1240px] items-center gap-6 px-6">
        <Link href="/shop" aria-label="Lilish Beauty Empire — shop home">
          <BrandLockup tone="light" priority />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1">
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
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition",
                  active
                    ? "bg-white/10 text-white"
                    : "text-muted hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon aria-hidden="true" />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white/75">
            ₦ NGN · Port Harcourt
          </span>

          {profile ? (
            <>
              {showStoreLink ? (
                <Link
                  href={vendorProfile ? "/seller/products" : "/onboarding/seller"}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-white/30 hover:text-white"
                >
                  <FiShoppingBag aria-hidden="true" />
                  {vendorProfile ? "Manage store" : "Start selling"}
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
                  className="h-10 w-10"
                />
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/5 hover:text-white"
              >
                <FiUser aria-hidden="true" />
                Sign in
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center rounded-full bg-[#C8102E] px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-[#E01936]"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
