import type { Metadata } from "next"

import { AuthRouteClient } from "@/components/auth-route-client"
import { safeInternalPath } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Create your Lilish Beauty Empire account",
  description:
    "Join Lilish Beauty Empire in seconds with just an email and password, then shop luxury wigs, hair, and beauty essentials delivered from Port Harcourt across Nigeria."
}

export default async function SignUpPage({
  searchParams
}: {
  searchParams?: Promise<{ next?: string | string[] }>
}) {
  const resolved = searchParams ? await searchParams : undefined
  return (
    <AuthRouteClient mode="signup" next={safeInternalPath(resolved?.next, "/shop")} />
  )
}
