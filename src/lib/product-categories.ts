export const PRODUCT_CATEGORIES = [
  { value: "wigs", label: "Wigs & Extensions" },
  { value: "haircare", label: "Hair Care" },
  { value: "skincare", label: "Skincare & Facials" },
  { value: "bodycare", label: "Body Care & Spa" },
  { value: "diffusers", label: "Diffusers & Scents" },
  { value: "accessories", label: "Beauty Accessories" }
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]["value"]

export const PRODUCT_CATEGORY_VALUES = PRODUCT_CATEGORIES.map((c) => c.value)

export const DEFAULT_PRODUCT_CATEGORY: ProductCategory = "wigs"

export function isProductCategory(value: unknown): value is ProductCategory {
  return (
    typeof value === "string" &&
    (PRODUCT_CATEGORY_VALUES as readonly string[]).includes(value)
  )
}

export function normalizeProductCategory(value: unknown): ProductCategory {
  return isProductCategory(value) ? value : DEFAULT_PRODUCT_CATEGORY
}

export function getProductCategoryLabel(value: unknown) {
  const category = normalizeProductCategory(value)
  return (
    PRODUCT_CATEGORIES.find((entry) => entry.value === category)?.label ??
    "Wigs & Extensions"
  )
}
