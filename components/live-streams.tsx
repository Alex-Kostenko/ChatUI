"use client"

import { useRouter } from "next/navigation"
import { Play, Users } from "lucide-react"
import type { Character } from "@/lib/types"

interface LiveStreamsProps {
  characters: Character[]
}

export function LiveStreams({ characters }: LiveStreamsProps) {
  const router = useRouter()
  const streams = characters.filter((c) => c.isOnline).slice(0, 4)

  const handleStreamClick = (character: Character) => {
    router.push(`/stream/${character.id}`)
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
      {streams.map((character) => (
        <div
          key={character.id}
          onClick={() => handleStreamClick(character)}
          className="group relative aspect-[9/16] cursor-pointer overflow-hidden rounded-xl bg-card transition-transform hover:scale-[1.02]"
        >
          <img
            src={character.fullImage || "/placeholder.svg"}
            alt={character.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-red-500 px-2 py-0.5 text-xs font-medium text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            LIVE
          </div>

          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white backdrop-blur-sm">
            <Users className="h-3 w-3" />
            {Math.floor(Math.random() * 500 + 100)}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-3">
            <p className="text-base font-medium text-white">{character.name}</p>
            <p className="text-xs text-white/70">{character.occupation}</p>
          </div>

          <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
            <div className="rounded-full bg-primary p-3">
              <Play className="h-6 w-6 text-primary-foreground" fill="currentColor" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
