/**
 * Lilish Beauty Empire company details shown across the store and footer.
 */

export const COMPANY_NAME = "Lilish Beauty Empire"

/** Salon & flagship store address in Port Harcourt. */
export const COMPANY_ADDRESS =
  "No. 3 Orogbum Crescent, GRA Phase II, Port Harcourt, Rivers State, Nigeria"

export const COMPANY_PHONE = "+234 904 014 4372"
export const COMPANY_WHATSAPP = "2349040144372"

export const COMPANY_STATS: Array<{ value: string; label: string }> = [
  { value: "4.4★", label: "Port Harcourt client rating" },
  { value: "Daily", label: "8:00 AM – 8:00 PM · GRA Phase II" },
  { value: "Nigeria", label: "Same-day PH & nationwide delivery" }
]

export const SOCIAL_LINKS: Array<{
  id: "facebook" | "instagram" | "tiktok"
  label: string
  href: string
}> = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/lilish_beauty_empire"
  }
]

export const FOOTER_LINKS: Array<{ label: string; href: string }> = [
  { label: "Shop all", href: "/search" },
  { label: "Wigs & Extensions", href: "/search?category=wigs" },
  { label: "Hair Care", href: "/search?category=haircare" },
  { label: "Skincare & Facials", href: "/search?category=skincare" },
  { label: "Body Care & Spa", href: "/search?category=bodycare" },
  { label: "Diffusers & Scents", href: "/search?category=diffusers" },
  { label: "Salon & Spa Services", href: "/services" },
  { label: "My orders", href: "/orders" }
]

export const LEGAL_LINKS: Array<{ label: string; href: string }> = [
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Delivery Policy", href: "/delivery-policy" },
  { label: "Refund and Return Policy", href: "/refund-policy" }
]
