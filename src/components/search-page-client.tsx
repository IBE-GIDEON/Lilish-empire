"use client"

import { ImageViewer, viewableImages } from "@/components/image-viewer"
import Link from "next/link"
import { useDeferredValue, useEffect, useRef, useState } from "react"
import { FiChevronRight, FiMapPin, FiSearch } from "react-icons/fi"

import {
  Avatar,
  Badge,
  Input,
  PAGE_WIDTH,
  SectionHeading,
  StarRating
} from "@/components/ui"
import { CATEGORY_TILES } from "@/lib/banners"
import {
  getProductCategoryLabel,
  isProductCategory
} from "@/lib/product-categories"
import { VENDOR_DISCOVERY_ENABLED } from "@/lib/feature-flags"
import { PriceTag } from "@/components/price-tag"
import { formatCategory } from "@/lib/format"
import {
  loadMarketplaceSearch,
  loadProductsByCategory,
  peekCachedMarketplaceSearch
} from "@/lib/marketplace"
import { getPrimaryProductImage } from "@/lib/product-images"
import { useMarketplaceRefresh } from "@/lib/use-marketplace-refresh"
import { usePageScroll } from "@/lib/use-page-scroll"
import {
  type MarketplaceSearchResults,
  type ProductSearchResult,
  type VendorSnapshot
} from "@/lib/types"
import { cn } from "@/lib/utils"

type SearchMode = "all" | "products" | "stores"

const emptyResults: MarketplaceSearchResults = {
  products: [],
  vendors: []
}

export function SearchPageClient({
  initialQuery = "",
  initialCategory = ""
}: {
  initialQuery?: string
  initialCategory?: string
}) {
  const initialResults = peekCachedMarketplaceSearch(initialQuery)
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState(
    isProductCategory(initialCategory) ? initialCategory : ""
  )
  const [mode, setMode] = useState<SearchMode>("all")
  const [results, setResults] = useState<MarketplaceSearchResults>(
    initialResults.products.length || initialResults.vendors.length
      ? initialResults
      : emptyResults
  )
  const [loading, setLoading] = useState(
    initialResults.products.length === 0 && initialResults.vendors.length === 0
  )
  const stickyRef = useRef<HTMLDivElement | null>(null)
  const compactRef = useRef(false)
  const deferredQuery = useDeferredValue(query)
  const refreshToken = useMarketplaceRefresh()
  const activeQuery = deferredQuery.trim()
  const showProducts = mode === "all" || mode === "products"
  const showVendors =
    VENDOR_DISCOVERY_ENABLED && (mode === "all" || mode === "stores")

  /**
   * Tapping a chip also rewrites ?q= so the view is shareable and Back works,
   * via replaceState rather than the router — no server round trip, and the
   * results are already being fetched client-side.
   */
  const selectCategory = (next: string) => {
    setCategory(next)

    if (typeof window === "undefined") return
    const url = new URL(window.location.href)
    if (next) {
      url.searchParams.set("category", next)
    } else {
      url.searchParams.delete("category")
    }
    window.history.replaceState(window.history.state, "", url.toString())
  }

  // Written to the DOM rather than to state: keeping it in state re-rendered
  // the whole results grid on every scroll frame.
  usePageScroll(({ scrollTop }) => {
    const next = scrollTop > 88
    if (next === compactRef.current) return
    compactRef.current = next
    if (stickyRef.current) {
      stickyRef.current.dataset.compact = next ? "true" : "false"
    }
  })

  useEffect(() => {
    let ignore = false
    setLoading(results.products.length === 0 && results.vendors.length === 0)

    // A shelf narrows by class, the words narrow within it, and the two stack:
    // "Closures and frontals" + "13x4" lands on exactly that closure.
    const request = category
      ? loadProductsByCategory(category, deferredQuery).then((products) => ({
          products,
          vendors: []
        }))
      : loadMarketplaceSearch(deferredQuery)

    request
      .then((data) => {
        if (!ignore) {
          setResults(data)
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false)
        }
      })

    return () => {
      ignore = true
    }
    // refreshToken ticks when a background check finds the catalogue changed.
  }, [category, deferredQuery, refreshToken])

  return (
    <div className="pb-safe-nav pt-0">
      <div className="bg-canvas">
        <div
          ref={stickyRef}
          data-compact="false"
          className="group pointer-events-none sticky top-0 z-20 -mb-12 md:top-[68px] lg:top-[72px] border-b border-transparent bg-transparent transition-colors duration-200 data-[compact=true]:border-white/10 data-[compact=true]:bg-[#080809]/95"
        >
          <div className="flex h-12 items-center justify-center">
            <span className="translate-y-1 text-sm font-semibold tracking-[-0.01em] text-ink opacity-0 transition duration-200 group-data-[compact=true]:translate-y-0 group-data-[compact=true]:opacity-100 dark:text-white">
              Search
            </span>
          </div>
        </div>

        <div className={`${PAGE_WIDTH.wide} bg-canvas px-3 pb-3 pt-3 sm:px-4 md:px-6`}>
          <h1 className="text-[26px] font-bold tracking-[-0.04em] text-ink sm:text-[32px]">Search</h1>
          <p className="mt-1 text-sm text-muted">
            {VENDOR_DISCOVERY_ENABLED
              ? "Search products, stores, categories, or cities in one place."
              : "Search any product by name, description, or category."}
          </p>

          <div className="relative mt-4">
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <Input
              className="pl-11"
              placeholder="Search any product name, description, or store"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          {/* All / Products / Stores only means something once there are other
              stores to filter down to. */}
          {VENDOR_DISCOVERY_ENABLED ? (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {([
                ["all", "All"],
                ["products", "Products"],
                ["stores", "Stores"]
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition",
                    mode === value
                      ? "border-transparent bg-chrome text-white dark:bg-brand dark:text-chrome"
                      : "border-border bg-surface text-muted hover:bg-canvas"
                  )}
                  onClick={() => setMode(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : null}

          {/* The same six as the home rail. Shown even with a query running,
              so a buyer can jump straight from one category to another. */}
          <div className="scrollbar-none mt-3 flex gap-2 overflow-x-auto pb-1">
            {CATEGORY_TILES.map((tile) => {
              const active = category === tile.term
              return (
                <button
                  key={tile.id}
                  type="button"
                  aria-pressed={active}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-2 text-xs font-semibold transition",
                    active
                      ? "border-transparent bg-[#C8102E] text-white"
                      : "border-border bg-surface text-muted hover:bg-canvas"
                  )}
                  onClick={() => selectCategory(active ? "" : tile.term)}
                >
                  {tile.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className={`${PAGE_WIDTH.wide} space-y-6 px-3 py-4 sm:px-4 md:px-6`}>
          {showProducts ? (
            <section>
              <SectionHeading
                title={activeQuery ? "Products" : "Trending products"}
                action={
                  <span className="text-xs font-medium text-muted">
                    {results.products.length} results
                  </span>
                }
              />
              {loading ? (
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 md:grid-cols-3 lg:gap-5 xl:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="aspect-[0.82] animate-pulse rounded-md bg-surface"
                    />
                  ))}
                </div>
              ) : results.products.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 md:grid-cols-3 lg:gap-5 xl:grid-cols-4">
                  {results.products.map((product, index) => (
                    <ProductSearchCard
                      key={product.id}
                      product={product}
                      priority={index < 4}
                    />
                  ))}
                </div>
              ) : activeQuery ? (
                <p className="text-sm leading-6 text-muted">
                  No product matched "{activeQuery}" yet. Try another word from
                  the seller's product name or description.
                </p>
              ) : null}
            </section>
          ) : null}

          {showVendors ? (
            <section>
              <SectionHeading
                title={activeQuery ? "Stores" : "Popular stores"}
                action={
                  <span className="text-xs font-medium text-muted">
                    {results.vendors.length} results
                  </span>
                }
              />
              {loading ? (
                <div className="space-y-2">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-[82px] animate-pulse border-b border-border bg-surface/80"
                    />
                  ))}
                </div>
              ) : results.vendors.length > 0 ? (
                <div className="divide-y divide-border overflow-hidden rounded-[24px] bg-surface">
                  {results.vendors.map((vendor) => (
                    <VendorSearchRow key={vendor.id} vendor={vendor} />
                  ))}
                </div>
              ) : activeQuery ? (
                <p className="text-sm leading-6 text-muted">
                  No store matched "{activeQuery}" directly. Try product words too,
                  not only vendor names.
                </p>
              ) : null}
            </section>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function ProductSearchCard({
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
    <div className="overflow-hidden rounded-md border border-border/70 bg-surface text-left transition-colors hover:bg-canvas">
      <button
        type="button"
        onClick={() => viewerImages.length > 0 && setViewerOpen(true)}
        aria-label={`View ${product.name} full screen`}
        className="relative block w-full overflow-hidden bg-canvas p-0 text-left"
      >
        <div className="relative w-full pb-[100%]">
          {primaryImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={primaryImage}
              alt={product.name}
              loading={priority ? "eager" : "lazy"}
              decoding={priority ? "sync" : "async"}
              fetchPriority={priority ? "high" : undefined}
              className="absolute inset-0 block h-full w-full object-cover"
            />
          ) : null}
        </div>
        {product.photoUrls.length > 1 ? (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-white sm:bottom-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
            +{product.photoUrls.length - 1}
          </span>
        ) : null}
      </button>
      <Link
        href={`/vendor/${product.vendor.id}?product=${product.id}`}
        className="block space-y-1.5 p-2.5 sm:space-y-2 sm:p-3"
      >
        <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink sm:text-sm sm:leading-5">{product.name}</p>
        <PriceTag
          price={product.price}
          compareAtPrice={product.compareAtPrice}
        />
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <Badge className="bg-canvas px-2 py-0.5 text-[10px] sm:px-2.5 sm:py-1 sm:text-[11px]">
            {getProductCategoryLabel(product.category)}
          </Badge>
          <span
            className={cn(
              "inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium sm:px-2.5 sm:py-1 sm:text-[11px]",
              product.inStock
                ? "bg-[#DAB866]/12 text-[#E5C97B]"
                : "bg-white/[0.06] text-white/50"
            )}
          >
            {product.inStock ? "In stock" : "Out of stock"}
          </span>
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

function VendorSearchRow({ vendor }: { vendor: VendorSnapshot }) {
  return (
    <Link
      href={`/vendor/${vendor.id}`}
      className="flex items-center gap-3 bg-surface px-4 py-3 transition hover:bg-canvas"
    >
      <Avatar src={vendor.storePhotoUrl} alt={vendor.storeName} />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[16px] font-bold text-ink">
              {vendor.storeName}
            </p>
            <div className="mt-1 flex items-center gap-2 text-[13px] text-muted">
              <Badge className="bg-canvas text-[11px]">
                {formatCategory(vendor.category)}
              </Badge>
              <span className="inline-flex items-center gap-1">
                <FiMapPin className="text-[11px]" />
                {vendor.city}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <StarRating rating={vendor.rating} size="sm" />
            <FiChevronRight className="text-muted" />
          </div>
        </div>
      </div>
    </Link>
  )
}
