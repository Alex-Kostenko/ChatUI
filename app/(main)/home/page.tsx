import { HomePageClient } from "@/components/home-page-client"
import { getStories, getCharacters } from "@/lib/actions/data"

export default async function HomePage() {
  const [stories, characters] = await Promise.all([getStories(), getCharacters()])

  return <HomePageClient initialStories={stories} characters={characters} />
}
