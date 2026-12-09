import { type ProductCategory } from "@/lib/product-categories"

export type HeroSlide = {
  id: string
  image: string
  eyebrow: string
  title: string
  subtitle: string
  ctaLabel: string
  href: string
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hair",
    image: "/banners/lilish-hero-hair.jpg",
    eyebrow: "Port Harcourt · GRA Phase II",
    title: "Luxury Hair & Wigs",
    subtitle:
      "Bone straight units, HD lace frontals, raw bundles & salon-grade hair care curated by Lilish Beauty Empire.",
    ctaLabel: "Shop Hair",
    href: "/search?category=wigs"
  },
  {
    id: "beauty",
    image: "/banners/lilish-hero-beauty.jpg",
    eyebrow: "Soft Life Essentials",
    title: "Skincare, Spa & Scents",
    subtitle:
      "Glow body oils, botanical facial scrubs, luxury reed diffusers & daily beauty rituals delivered across Nigeria.",
    ctaLabel: "Shop Beauty",
    href: "/search?category=skincare"
  }
]

export type CategoryTile = {
  id: string
  image: string
  label: string
  caption: string
  term: ProductCategory
}

export function categoryHref(tile: CategoryTile) {
  return `/search?category=${encodeURIComponent(tile.term)}`
}

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "wigs",
    image: "/banners/tile-wigs.jpg",
    label: "Wigs & Extensions",
    caption: "HD lace, bone straight, curls & bundles",
    term: "wigs"
  },
  {
    id: "haircare",
    image: "/banners/lilish-hero-hair.jpg",
    label: "Hair Care",
    caption: "Lace melt, serums, edge control & tools",
    term: "haircare"
  },
  {
    id: "skincare",
    image: "/banners/lilish-hero-beauty.jpg",
    label: "Skincare & Facials",
    caption: "Glow scrubs, serums, masks & cleansers",
    term: "skincare"
  },
  {
    id: "bodycare",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    label: "Body Care & Spa",
    caption: "Body oils, scrubs & soft-life rituals",
    term: "bodycare"
  },
  {
    id: "diffusers",
    image: "/banners/tile-combo-v2.jpg",
    label: "Diffusers & Scents",
    caption: "Luxury reed diffusers & room mists",
    term: "diffusers"
  },
  {
    id: "accessories",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    label: "Beauty Accessories",
    caption: "Bonnets, brushes, lashes & gift sets",
    term: "accessories"
  }
]
