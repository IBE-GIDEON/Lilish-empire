import { NextResponse } from "next/server"

import { canUseDemoMode, hasSupabaseAdmin } from "@/lib/env"
import { type DeliveryOption } from "@/lib/delivery"
import { loadDeliveryOptions, loadDeliveryPrices } from "@/lib/delivery-prices-store"
import { getSupabaseAdminClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"
export const revalidate = 0

const DEMO_DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "pickup",
    label: "Store pickup — Port Harcourt",
    detail: "No. 3 Orogbum Crescent, GRA Phase II, Port Harcourt (Daily 8 AM – 8 PM)",
    fee: 0,
    active: true,
    sortOrder: 0
  },
  {
    id: "ph_central",
    label: "Port Harcourt (GRA · Woji · Trans-Amadi)",
    detail: "Same-day dispatch from our GRA Phase II studio",
    fee: 3000,
    active: true,
    sortOrder: 1
  },
  {
    id: "ph_outer",
    label: "Port Harcourt (Outer Areas)",
    detail: "Choba, Rumuokoro, Eleme, Eneka & surrounding areas",
    fee: 4500,
    active: true,
    sortOrder: 2
  },
  {
    id: "nigeria_nationwide",
    label: "Nationwide Nigeria Express",
    detail: "2–4 working days delivery to Lagos, Abuja & other states",
    fee: 7500,
    active: true,
    sortOrder: 3
  }
]

export async function GET() {
  const supabase = getSupabaseAdminClient()
  if (!hasSupabaseAdmin || !supabase) {
    if (canUseDemoMode) {
      return NextResponse.json({
        prices: {},
        options: DEMO_DELIVERY_OPTIONS
      })
    }
    return NextResponse.json(
      { error: "Delivery prices are unavailable right now." },
      { status: 503 }
    )
  }

  try {
    const [prices, options] = await Promise.all([
      loadDeliveryPrices(supabase),
      loadDeliveryOptions(supabase)
    ])
    return NextResponse.json({ prices, options })
  } catch (error) {
    console.error("Delivery prices read failed", error)
    return NextResponse.json(
      { error: "Delivery prices are unavailable right now." },
      { status: 503 }
    )
  }
}
