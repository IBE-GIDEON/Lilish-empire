import type { Metadata } from "next"

import { VendorStoreClient } from "@/components/vendor-store-client"
import { formatCurrency } from "@/lib/format"
import { normalizeProductPhotoUrls } from "@/lib/product-images"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { firstParam } from "@/lib/utils"

export async function generateMetadata({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>
  searchParams?: Promise<{ product?: string | string[] }>
}): Promise<Metadata> {
  const { id } = await params
  const resolvedSearchParams = searchParams ? await searchParams : undefined
  const supabase = getSupabaseServerClient()

  if (!supabase) {
    return { title: "Store — Lilish Beauty Empire" }
  }

  const productId = firstParam(resolvedSearchParams?.product)?.trim()

  const [{ data: vendor }, { data: product }] = await Promise.all([
    supabase
      .from("vendor_profiles")
      .select("store_name, bio, store_photo_url, city, category")
      .eq("id", id)
      .maybeSingle(),
    productId
      ? supabase
          .from("products")
          .select("name, description, price, photo_url, photo_urls, in_stock")
          .eq("id", productId)
          .eq("vendor_id", id)
          .maybeSingle()
      : Promise.resolve({ data: null })
  ])

  if (!vendor) {
    return { title: "Store — Lilish Beauty Empire" }
  }

  const storeUrl = `/vendor/${id}`

  if (product) {
    const photos = normalizeProductPhotoUrls(
      product.photo_urls as string[] | null,
      product.photo_url as string | null
    )
    const price = formatCurrency(Number(product.price))
    const title = `${product.name} — ${price} | ${vendor.store_name}`
    const description =
      product.description?.trim() ||
      `${product.name} for ${price} from ${vendor.store_name}${
        vendor.city ? ` in ${vendor.city}` : ""
      }. Order on Lilish Beauty Empire.`

    const image = photos[0] ?? vendor.store_photo_url ?? "/banners/hero-noir.jpg"

    return {
      title,
      description,
      openGraph: {
        type: "website",
        siteName: "Lilish Beauty Empire",
        url: `${storeUrl}?product=${productId}`,
        title,
        description,
        images: [{ url: image, width: 800, height: 800, alt: product.name }]
      },
      twitter: {
        card: photos[0] ? "summary_large_image" : "summary",
        title,
        description,
        images: [image]
      }
    }
  }

  const title = `${vendor.store_name} — Lilish Beauty Empire`
  const description =
    vendor.bio?.trim() ||
    `Shop ${vendor.store_name} on Lilish Beauty Empire${vendor.city ? ` · ${vendor.city}` : ""}.`

  const ogImage = vendor.store_photo_url
    ? [{ url: vendor.store_photo_url, width: 800, height: 800, alt: vendor.store_name }]
    : [{ url: "/banners/hero-noir.jpg", width: 800, height: 800, alt: "Lilish Beauty Empire" }]

  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "Lilish Beauty Empire",
      url: storeUrl,
      title,
      description,
      images: ogImage
    },
    twitter: {
      card: vendor.store_photo_url ? "summary_large_image" : "summary",
      title,
      description,
      images: vendor.store_photo_url
        ? [vendor.store_photo_url]
        : ["/banners/hero-noir.jpg"]
    }
  }
}

export default async function VendorPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>
  searchParams?: Promise<{ product?: string | string[] }>
}) {
  const { id } = await params
  const resolvedSearchParams = searchParams ? await searchParams : undefined

  return (
    <VendorStoreClient
      vendorId={id}
      initialProductId={firstParam(resolvedSearchParams?.product)}
    />
  )
}
