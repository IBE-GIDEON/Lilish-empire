import type { Metadata } from "next"

import { AuthRouteClient } from "@/components/auth-route-client"
import { safeInternalPath } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Sign in to Lilish Beauty Empire",
  description:
    "Sign in to Lilish Beauty Empire to track your orders, save delivery details, and pick up where you left off."
}

export default async function LoginPage({
  searchParams
}: {
  searchParams?: Promise<{ next?: string | string[] }>
}) {
  const resolved = searchParams ? await searchParams : undefined
  return (
    <AuthRouteClient mode="signin" next={safeInternalPath(resolved?.next, "/shop")} />
  )
}
