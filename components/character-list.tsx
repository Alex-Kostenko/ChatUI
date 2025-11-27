"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"
import type { Character } from "@/lib/types"
import { cn } from "@/lib/utils"

interface CharacterListProps {
  characters: Character[]
}

export function CharacterList({ characters }: CharacterListProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
      {characters.map((character) => (
        <div
          key={character.id}
          className="group relative overflow-hidden rounded-xl bg-card transition-all hover:bg-card-hover"
        >
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={character.fullImage || "/placeholder.svg?height=400&width=300&query=anime girl"}
              alt={character.name}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute left-2 top-2 lg:left-3 lg:top-3">
            <div
              className={cn(
                "h-2.5 w-2.5 rounded-full border-2 border-background lg:h-3 lg:w-3",
                character.isOnline ? "bg-green-500" : "bg-muted",
              )}
            />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-3 lg:p-4">
            <h3 className="text-sm font-semibold text-white lg:text-base">{character.name}</h3>
            <p className="mb-2 text-xs text-white/70 lg:mb-3">
              {character.age} • {character.personality}
            </p>
            <Link
              href={`/chat/${character.id}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary-hover lg:gap-2 lg:py-2 lg:text-sm"
            >
              <MessageCircle className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              Chat
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
