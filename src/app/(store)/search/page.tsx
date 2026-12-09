import { SearchPageClient } from "@/components/search-page-client"

export default async function SearchPage({
  searchParams
}: {
  searchParams?: Promise<{ q?: string | string[]; category?: string | string[] }>
}) {
  const resolved = searchParams ? await searchParams : undefined
  const first = (value?: string | string[]) =>
    (Array.isArray(value) ? value[0] : value) ?? ""

  return (
    <SearchPageClient
      initialQuery={first(resolved?.q)}
      initialCategory={first(resolved?.category)}
    />
  )
}
