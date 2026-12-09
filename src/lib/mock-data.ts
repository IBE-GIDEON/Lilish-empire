import { type DemoState } from "@/lib/types"

const now = new Date("2026-12-08T08:00:00.000Z")

function daysAgo(days: number) {
  const copy = new Date(now)
  copy.setDate(copy.getDate() - days)
  return copy.toISOString()
}

export function createInitialDemoState(): DemoState {
  return {
    users: [
      {
        id: "user-client",
        email: "client@lilishempire.com",
        phone: "+2349018646655",
        fullName: "Chidinma Eze",
        profilePhotoUrl:
          "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&q=80",
        accountType: "buyer",
        createdAt: daysAgo(90)
      },
      {
        id: "user-lilish-admin",
        email: "store@lilishempire.com",
        phone: "+2349040144372",
        fullName: "Lilish Beauty Empire",
        profilePhotoUrl: "/banners/lilish-hero-hair.jpg",
        accountType: "both",
        createdAt: daysAgo(180)
      }
    ],
    vendors: [
      {
        id: "vendor-lilish-empire",
        userId: "user-lilish-admin",
        storeName: "Lilish Beauty Empire",
        storePhotoUrl: "/banners/lilish-hero-hair.jpg",
        bio: "Luxury wigs, hair care, skincare, body care, reed diffusers & beauty accessories — No. 3 Orogbum Crescent, GRA Phase II, Port Harcourt.",
        category: "wigs",
        city: "Port Harcourt",
        whatsappNumber: "2349040144372",
        bankName: "GTBank",
        accountName: "Lilish Beauty Empire",
        accountNumber: "0123456789",
        paymentNote: "Send proof on WhatsApp after transfer or pay instantly at checkout.",
        isActive: true,
        totalSales: 486,
        rating: 4.8,
        createdAt: daysAgo(180)
      }
    ],
    products: [
      {
        id: "lilish-prod-1",
        vendorId: "vendor-lilish-empire",
        name: "Silky Bone Straight 13x4 Frontal Wig (24\")",
        category: "wigs",
        description: "Double-drawn silky bone straight human hair unit with pre-plucked HD frontal lace and natural hairline.",
        price: 185000,
        compareAtPrice: 215000,
        photoUrl: "/banners/tile-wigs.jpg",
        photoUrls: ["/banners/tile-wigs.jpg", "/banners/lilish-hero-hair.jpg"],
        inStock: true,
        createdAt: daysAgo(1)
      },
      {
        id: "lilish-prod-2",
        vendorId: "vendor-lilish-empire",
        name: "Raw Vietnamese Deep Wave 3-Bundle Set",
        category: "wigs",
        description: "Three full-to-the-tips raw human hair wave bundles curated for seamless installs and custom wig making.",
        price: 155000,
        compareAtPrice: 175000,
        photoUrl: "/banners/lilish-hero-hair.jpg",
        photoUrls: ["/banners/lilish-hero-hair.jpg", "/banners/tile-bundles.jpg"],
        inStock: true,
        createdAt: daysAgo(2)
      },
      {
        id: "lilish-prod-3",
        vendorId: "vendor-lilish-empire",
        name: "5x5 Transparent HD Lace Closure",
        category: "wigs",
        description: "Ultra-thin melt-ready 5x5 Swiss HD lace closure with softly bleached knots and natural parting.",
        price: 68000,
        photoUrl: "/banners/tile-closures.jpg",
        photoUrls: ["/banners/tile-closures.jpg", "/banners/cat-lace.jpg"],
        inStock: true,
        createdAt: daysAgo(3)
      },
      {
        id: "lilish-prod-4",
        vendorId: "vendor-lilish-empire",
        name: "Silk Lace Melt Spray & Edge Control Kit",
        category: "haircare",
        description: "Salon-grade invisible lace hold spray, satin melt band, and flake-free edge tamer used in our GRA studio.",
        price: 18500,
        photoUrl: "/banners/tile-essentials.jpg",
        photoUrls: ["/banners/tile-essentials.jpg", "/banners/lilish-hero-hair.jpg"],
        inStock: true,
        createdAt: daysAgo(4)
      },
      {
        id: "lilish-prod-5",
        vendorId: "vendor-lilish-empire",
        name: "Lilish Argan Shine & Heat Protectant Serum",
        category: "haircare",
        description: "Feather-light nourishing hair serum that restores mirror shine to wigs, weaves, and natural hair.",
        price: 16000,
        compareAtPrice: 19500,
        photoUrl: "/banners/lilish-hero-hair.jpg",
        photoUrls: ["/banners/lilish-hero-hair.jpg"],
        inStock: true,
        createdAt: daysAgo(5)
      },
      {
        id: "lilish-prod-6",
        vendorId: "vendor-lilish-empire",
        name: "Botanical Honey & Turmeric Glow Scrub",
        category: "skincare",
        description: "Gentle exfoliating facial polish inspired by our in-studio glow facials for smooth, radiant skin.",
        price: 24000,
        photoUrl: "/banners/lilish-hero-beauty.jpg",
        photoUrls: ["/banners/lilish-hero-beauty.jpg"],
        inStock: true,
        createdAt: daysAgo(6)
      },
      {
        id: "lilish-prod-7",
        vendorId: "vendor-lilish-empire",
        name: "Radiance Vitamin C & Peptide Face Serum",
        category: "skincare",
        description: "Concentrated brightening glow serum formulated to hydrate, even tone, and boost glass-skin clarity.",
        price: 28500,
        compareAtPrice: 34000,
        photoUrl:
          "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
        photoUrls: [
          "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
          "/banners/lilish-hero-beauty.jpg"
        ],
        inStock: true,
        createdAt: daysAgo(7)
      },
      {
        id: "lilish-prod-8",
        vendorId: "vendor-lilish-empire",
        name: "Soft-Life Shimmer Golden Body Oil",
        category: "bodycare",
        description: "Rich non-greasy botanical body oil infused with sweet almond & warm amber notes for luminous skin.",
        price: 26000,
        photoUrl: "/banners/lilish-hero-beauty.jpg",
        photoUrls: ["/banners/lilish-hero-beauty.jpg"],
        inStock: true,
        createdAt: daysAgo(8)
      },
      {
        id: "lilish-prod-9",
        vendorId: "vendor-lilish-empire",
        name: "Velvet Rose & Shea Whipped Body Butter",
        category: "bodycare",
        description: "Deep-moisture spa body butter with delicate crimson rose & vanilla scent for lasting softness.",
        price: 19500,
        photoUrl:
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
        photoUrls: [
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80"
        ],
        inStock: true,
        createdAt: daysAgo(9)
      },
      {
        id: "lilish-prod-10",
        vendorId: "vendor-lilish-empire",
        name: "Oud & Velvet Rose Luxury Reed Diffuser",
        category: "diffusers",
        description: "Signature Lilish Beauty Empire studio fragrance in smoked obsidian glass with long-lasting black reeds.",
        price: 32000,
        compareAtPrice: 38000,
        photoUrl: "/banners/lilish-hero-beauty.jpg",
        photoUrls: ["/banners/lilish-hero-beauty.jpg"],
        inStock: true,
        createdAt: daysAgo(10)
      },
      {
        id: "lilish-prod-11",
        vendorId: "vendor-lilish-empire",
        name: "Midnight Vanilla & Amber Room Mist",
        category: "diffusers",
        description: "Fine luxury linen and room spray crafted to bring the calm spa atmosphere home.",
        price: 17500,
        photoUrl: "/banners/tile-combo-v2.jpg",
        photoUrls: ["/banners/tile-combo-v2.jpg", "/banners/lilish-hero-beauty.jpg"],
        inStock: true,
        createdAt: daysAgo(11)
      },
      {
        id: "lilish-prod-12",
        vendorId: "vendor-lilish-empire",
        name: "Silk Bonnet, Gold Detangler & Velvet Lip Set",
        category: "accessories",
        description: "Curated beauty accessories box featuring a double-lined crimson silk bonnet, wide-tooth gold comb & gloss.",
        price: 24500,
        photoUrl:
          "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
        photoUrls: [
          "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80",
          "/banners/lilish-hero-hair.jpg"
        ],
        inStock: true,
        createdAt: daysAgo(12)
      }
    ],
    orders: [
      {
        id: "order-lilish-1",
        buyerId: "user-client",
        vendorId: "vendor-lilish-empire",
        items: [
          {
            productId: "lilish-prod-4",
            name: "Silk Lace Melt Spray & Edge Control Kit",
            price: 18500,
            quantity: 1
          }
        ],
        totalAmount: 18500,
        status: "delivered",
        paymentMethod: "vendor_transfer",
        paymentStatus: "paid_to_vendor",
        paymentReference: "LILISH-PH-001",
        deliveryAddress: "14 Evo Road, GRA Phase II, Port Harcourt, Rivers State",
        createdAt: daysAgo(5)
      }
    ],
    reviews: [
      {
        id: "review-lilish-1",
        orderId: "order-lilish-1",
        buyerId: "user-client",
        vendorId: "vendor-lilish-empire",
        rating: 5,
        comment: "Super neat packaging and fast same-day dispatch right here in GRA Phase II, Port Harcourt.",
        createdAt: daysAgo(4)
      }
    ]
  }
}
