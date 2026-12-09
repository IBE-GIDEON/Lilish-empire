import {
  type AccountType,
  type OrderItem,
  type PaymentMethod,
  type PaymentStatus,
  type OrderStatus,
  type VendorCategory
} from "@/lib/types"

export const BRAND = {
  primary: "#25D366",
  background: "#FFFFFF",
  secondaryBackground: "#F5F7F6",
  textPrimary: "#111B21",
  textSecondary: "#667781",
  whatsapp: "#25D366",
  success: "#3A6B4A",
  warning: "#9B7D0A"
} as const

export const APP_NAME = "Lilish Beauty Empire"
export const DEMO_OTP = "123456"
export const DEMO_STATE_KEY = "lilish-demo-state-v2"
export const DEMO_USER_KEY = "lilish-demo-user"
export const AUTH_SNAPSHOT_KEY = "lilish-auth-snapshot"
export const VIEW_MODE_KEY = "lilish-view-mode"
export const CART_KEY = "lilish-cart"
export const OFFLINE_DB_NAME = "lilish-offline"
export const OFFLINE_ORDER_STORE = "order-intents"
export const THEME_KEY = "lilish-theme"
export const LANGUAGE_KEY = "lilish-language"
export const CURRENCY_KEY = "lilish-currency"
export const RATES_CACHE_KEY = "lilish-fx-rates"

/**
 * Only the values `public.vendor_category` accepts. The old list offered nine
 * more — phones, beauty, footwear and so on — none of which exist in the enum,
 * so picking one failed the insert and the store never got created.
 */
export const CATEGORY_OPTIONS: Array<{
  label: string
  value: VendorCategory
}> = [
  { label: "Wigs & Hair", value: "wigs" },
  { label: "Cosmetics", value: "cosmetics" },
  { label: "Fashion", value: "fashion" },
  { label: "Jewellery", value: "jewellery" },
  { label: "Watches", value: "watches" },
  { label: "Other", value: "other" }
]

export const ACCOUNT_TYPE_OPTIONS: Array<{
  label: string
  value: AccountType
}> = [
  { label: "Buyer", value: "buyer" },
  { label: "Seller", value: "seller" }
]

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className: "bg-[#DAB866]/15 text-[#E5C97B]"
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-white/12 text-white"
  },
  dispatched: {
    label: "Dispatched",
    className: "bg-[#DAB866]/20 text-[#F0D78C]"
  },
  delivered: {
    label: "Delivered",
    className: "bg-white/15 text-white"
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-white/[0.06] text-white/50"
  }
}

export const PAYMENT_METHOD_META: Record<
  PaymentMethod,
  { label: string; helper: string }
> = {
  pay_on_delivery: {
    label: "Pay on Delivery",
    helper: "Inspect the item first, then pay when it arrives."
  },
  vendor_transfer: {
    label: "Bank Transfer",
    helper: "Send the money to the account shown, then place your order."
  },
  paystack: {
    label: "Card or bank transfer",
    helper:
      "Pay by card, bank transfer or USSD. Confirmed automatically, with no waiting for the seller."
  }
}

export const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  { label: string; className: string; helper: string }
> = {
  awaiting_seller_confirmation: {
    label: "Waiting for Store",
    className: "bg-white/10 text-white/80",
    helper: "Lilish Beauty Empire needs to confirm before payment moves."
  },
  pay_on_delivery: {
    label: "Pay on Delivery",
    className: "bg-[#DAB866]/15 text-[#E5C97B]",
    helper: "Payment happens at delivery."
  },
  awaiting_vendor_payment: {
    label: "Awaiting Transfer",
    className: "bg-[#DAB866]/15 text-[#E5C97B]",
    helper: "Complete your bank transfer and let us confirm receipt."
  },
  paid_to_vendor: {
    label: "Paid",
    className: "bg-white/15 text-white",
    helper: "Your direct payment has been confirmed."
  },
  awaiting_card_payment: {
    label: "Awaiting Card Payment",
    className: "bg-[#DAB866]/15 text-[#E5C97B]",
    helper: "Finish the card checkout to confirm this order."
  },
  paid_by_card: {
    label: "Paid",
    className: "bg-white/15 text-white",
    helper: "Payment confirmed."
  }
}

export function normalizeOrderStatus(value: unknown): OrderStatus {
  return value === "confirmed" ||
    value === "dispatched" ||
    value === "delivered" ||
    value === "cancelled"
    ? value
    : "pending"
}

export function normalizePaymentMethod(value: unknown): PaymentMethod {
  if (value === "vendor_transfer") return "vendor_transfer"
  // Legacy rows: "flutterwave" was card checkout before Paystack, and "paypal"
  // rows were never captured, so they are shown as the card route they used.
  if (value === "paystack" || value === "flutterwave" || value === "paypal") {
    return "paystack"
  }
  return "pay_on_delivery"
}

export function normalizePaymentStatus(
  value: unknown,
  paymentMethod: PaymentMethod
): PaymentStatus {
  if (
    value === "awaiting_seller_confirmation" ||
    value === "pay_on_delivery" ||
    value === "awaiting_vendor_payment" ||
    value === "paid_to_vendor" ||
    value === "awaiting_card_payment" ||
    value === "paid_by_card"
  ) {
    return value
  }

  if (value === "awaiting_confirmation") {
    return "awaiting_seller_confirmation"
  }

  if (value === "paid" || value === "paid_to_platform" || value === "payment_received") {
    return paymentMethod === "vendor_transfer" ? "paid_to_vendor" : "pay_on_delivery"
  }

  if (paymentMethod === "paystack") return "awaiting_card_payment"

  return paymentMethod === "vendor_transfer"
    ? "awaiting_seller_confirmation"
    : "pay_on_delivery"
}

export function normalizeOrderItems(value: unknown): OrderItem[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item) && typeof item === "object" && !Array.isArray(item)
    )
    .map((item, index) => ({
      productId: String(item.productId ?? item.product_id ?? `item-${index}`),
      name: String(item.name ?? "Item"),
      price: Number(item.price ?? 0),
      quantity: Math.max(1, Number(item.quantity ?? 1))
    }))
}

export function getOrderStatusMeta(value: unknown) {
  return ORDER_STATUS_META[normalizeOrderStatus(value)]
}

export function getPaymentMethodMeta(value: unknown) {
  return PAYMENT_METHOD_META[normalizePaymentMethod(value)]
}

export function getPaymentStatusMeta(value: unknown, paymentMethod: unknown) {
  return PAYMENT_STATUS_META[
    normalizePaymentStatus(value, normalizePaymentMethod(paymentMethod))
  ]
}

export const BOTTOM_NAV_ITEMS = [
  { href: "/shop", label: "Shop" },
  { href: "/search", label: "Search" },
  { href: "/orders", label: "Orders" },
  { href: "/profile", label: "Profile" }
] as const
