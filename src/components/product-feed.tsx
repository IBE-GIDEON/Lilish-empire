"use client"

import { ImageViewer, viewableImages } from "@/components/image-viewer"
import Link from "next/link"
import { useState, type ReactNode } from "react"

import { RemoteImage } from "@/components/remote-image"
import { Badge, StarRating } from "@/components/ui"
import { PriceTag } from "@/components/price-tag"
import { getProductCategoryLabel } from "@/lib/product-categories"
import { getPrimaryProductImage } from "@/lib/product-images"
import { type ProductSearchResult } from "@/lib/types"
import { usePageScroll } from "@/lib/use-page-scroll"
import { cn } from "@/lib/utils"

export function ProductFeed({
  products,
  onReachEnd,
  hasMore = false,
  loading = false,
  header,
  stickyHeader,
  emptyState,
  onScrollPositionChange,
  className
}: {
  products: ProductSearchResult[]
  onReachEnd?: () => void
  hasMore?: boolean
  loading?: boolean
  header?: ReactNode
  stickyHeader?: ReactNode
  emptyState?: ReactNode
  onScrollPositionChange?: (scrollTop: number) => void
  className?: string
}) {
  usePageScroll(({ scrollTop, nearBottom }) => {
    onScrollPositionChange?.(scrollTop)
    if (onReachEnd && hasMore && nearBottom) {
      onReachEnd()
    }
  })

  return (
    <div className={cn("bg-canvas", className)}>
      {stickyHeader ? stickyHeader : null}
      {header ? <div>{header}</div> : null}

      {loading ? (
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-2 gap-2.5 px-3 pb-5 pt-4 sm:gap-3.5 sm:px-4 md:grid-cols-3 md:px-6 lg:gap-5 xl:grid-cols-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-md border border-border/70 bg-surface"
            >
              <div className="aspect-square animate-pulse bg-canvas" />
              <div className="space-y-2 p-3">
                <div className="h-3 w-20 animate-pulse rounded-full bg-canvas" />
                <div className="h-4 w-4/5 animate-pulse rounded-full bg-canvas" />
                <div className="h-4 w-2/5 animate-pulse rounded-full bg-canvas" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-2 gap-2.5 px-3 pb-5 pt-4 sm:gap-3.5 sm:px-4 md:grid-cols-3 md:px-6 lg:gap-5 xl:grid-cols-4">
          {products.map((product, index) => (
            <ProductFeedCard key={product.id} product={product} priority={index < 4} />
          ))}
        </div>
      ) : (
        <div className="mx-auto w-full max-w-[1280px] px-3 pb-8 pt-6 text-sm leading-6 text-muted sm:px-4 md:px-6">
          {emptyState}
        </div>
      )}

      {hasMore ? (
        <div className="px-4 pb-4 text-center text-xs text-muted">
          Loading more products...
        </div>
      ) : null}
    </div>
  )
}

function ProductFeedCard({
  product,
  priority = false
}: {
  product: ProductSearchResult
  priority?: boolean
}) {
  const primaryImage = getPrimaryProductImage(product)

  const [viewerOpen, setViewerOpen] = useState(false)
  const viewerImages = viewableImages(
    product.photoUrls?.length ? product.photoUrls : [primaryImage]
  )

  return (
    <div className="overflow-hidden rounded-md border border-border/70 bg-surface text-left transition-colors hover:bg-surface/90">
      <button
        type="button"
        onClick={() => viewerImages.length > 0 && setViewerOpen(true)}
        aria-label={`View ${product.name} full screen`}
        className="relative block w-full overflow-hidden bg-canvas p-0 text-left"
      >
        <div className="relative w-full pb-[100%]">
          {primaryImage ? (
            <RemoteImage
              src={primaryImage}
              alt={product.name}
              priority={priority}
              className={cn(
                "absolute inset-0 h-full w-full object-cover",
                !product.inStock && "opacity-40"
              )}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-canvas text-xs font-medium text-muted">
              No photo
            </div>
          )}
        </div>

        {/* Out of stock — centred overlay */}
        {!product.inStock ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white">
              Out of Stock
            </span>
          </div>
        ) : (
          /* In stock — small dot badge top-left */
          <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/90">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DAB866]" />
            In Stock
          </span>
        )}

        {/* Photo count — bottom right */}
        {product.photoUrls.length > 1 ? (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/60 px-2 py-1 text-[10px] font-semibold text-white">
            +{product.photoUrls.length - 1}
          </span>
        ) : null}
      </button>

      <Link
        href={`/vendor/${product.vendor.id}?product=${product.id}`}
        className="block space-y-2 p-3"
      >
        <p className="line-clamp-2 text-sm font-semibold leading-5 text-ink">
          {product.name}
        </p>
        <PriceTag
          price={product.price}
          compareAtPrice={product.compareAtPrice}
        />

        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-canvas text-[11px]">
            {getProductCategoryLabel(product.category)}
          </Badge>
          {/* Keyed on rating, not reviewCount: the feed mappers hardcode
              reviewCount to 0, so a count-based test would say "New" forever.
              rating is maintained by the update_vendor_rating trigger and is
              0 until the first review, which is exactly the test we want —
              and before then a flat 0.0 reads worse than saying nothing. */}
          {product.vendor.rating > 0 ? (
            <StarRating rating={product.vendor.rating} />
          ) : (
            <span className="text-[11px] font-medium text-muted">New</span>
          )}
        </div>
      </Link>
      {viewerOpen ? (
        <ImageViewer
          images={viewerImages}
          alt={product.name}
          onClose={() => setViewerOpen(false)}
        />
      ) : null}
    </div>
  )
}
