import { getCharacters } from "@/lib/actions/data"
import { DiscoverPageClient } from "@/components/discover/discover-page-client"

export default async function DiscoverPage() {
  const characters = await getCharacters()
  return <DiscoverPageClient characters={characters} />
}
