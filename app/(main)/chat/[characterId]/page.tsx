import { getCharacters, getCharacterById } from "@/lib/actions/data"
import { ChatPageClient } from "@/components/chat/chat-page-client"
import { notFound } from "next/navigation"

interface ChatDetailPageProps {
  params: Promise<{ characterId: string }>
}

export default async function ChatDetailPage({ params }: ChatDetailPageProps) {
  const { characterId } = await params
  const [character, characters] = await Promise.all([getCharacterById(characterId), getCharacters()])

  if (!character) {
    notFound()
  }

  return <ChatPageClient character={character} allCharacters={characters} />
}
