import { type Metadata } from "next"

import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Delivery Policy"
}

export default function DeliveryPolicyPage() {
  return (
    <LegalPage
      title="Delivery Policy"
      lastUpdated="December 2026"
      intro="This policy explains how Lilish Beauty Empire orders are processed and delivered across Port Harcourt and nationwide in Nigeria once payment is confirmed."
      sections={[
        {
          heading: "Order processing",
          body: [
            "We process orders once payment is confirmed. In-stock hair, skincare, body care, diffusers, and beauty essentials are prepared directly at our GRA Phase II studio in Port Harcourt."
          ]
        },
        {
          heading: "Where we deliver",
          body: [
            "We offer walk-in pickup at our studio (No. 3 Orogbum Crescent, GRA Phase II, Port Harcourt), same-day rider dispatch within Port Harcourt (GRA, Woji, Trans-Amadi, Rumuokoro, Choba, Eleme & surrounding areas), and nationwide express delivery across Nigeria."
          ]
        },
        {
          heading: "Delivery time",
          body: [
            "Port Harcourt orders typically arrive the same day (or next day for late-evening orders). Nationwide Nigeria orders typically arrive within 2 to 4 working days via our trusted courier partners."
          ]
        },
        {
          heading: "Delivery charges",
          body: [
            "All prices and delivery fees are billed in Nigerian Naira (₦ NGN) and displayed clearly before checkout. Store pickup at No. 3 Orogbum Crescent is free."
          ]
        },
        {
          heading: "Your delivery details",
          body: [
            "Please double-check your full name, active Nigerian phone number, and complete street address before placing your order so our dispatch rider or courier can reach you without delay."
          ]
        },
        {
          heading: "Inspecting your order",
          body: [
            "Inspect your package upon arrival. If you receive the wrong item or a visibly damaged product, contact us within 48 hours with clear photos or videos so we can resolve it promptly."
          ]
        },
        {
          heading: "Contact us",
          body: [
            "For delivery questions, contact Lilish Beauty Empire:",
            "Phone or WhatsApp: +234 904 014 4372",
            "Email: hello@lilishempire.com",
            "Address: No. 3 Orogbum Crescent, GRA Phase II, Port Harcourt, Rivers State, Nigeria",
            "Please include your order number or the phone number used when placing your order."
          ]
        }
      ]}
    />
  )
}
