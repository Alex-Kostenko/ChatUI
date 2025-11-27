import { characters } from "@/lib/mock-data"
import { StreamPageClient } from "@/components/stream-page-client"
import { notFound } from "next/navigation"

interface StreamPageProps {
  params: Promise<{ id: string }>
}

export default async function StreamPage({ params }: StreamPageProps) {
  const { id } = await params
  const character = characters.find((c) => c.id === id)

  if (!character) {
    notFound()
  }

  return <StreamPageClient character={character} />
}
