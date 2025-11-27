"use client"

import type { Character } from "@/lib/types"
import { X } from "lucide-react"

interface CharacterSidebarProps {
  character: Character
  onClose?: () => void
}

export function CharacterSidebar({ character, onClose }: CharacterSidebarProps) {
  return (
    <div className="relative flex h-full flex-col border-l border-border bg-card">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm hover:bg-background xl:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      )}

      <div className="aspect-[3/4] w-full overflow-hidden">
        <img
          src={character.fullImage || "/placeholder.svg"}
          alt={character.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <h2 className="mb-1 text-xl font-bold text-foreground">{character.name}</h2>
        <p className="mb-4 text-sm text-muted">{character.occupation}</p>

        <p className="mb-4 text-sm leading-relaxed text-foreground/80">{character.description}</p>

        <div className="mb-4 h-px bg-border" />

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-muted">Age</span>
            <span className="text-sm font-medium text-foreground">{character.age}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted">Body</span>
            <span className="text-sm font-medium text-foreground">{character.body}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted">Personality</span>
            <span className="text-sm font-medium text-foreground">{character.personality}</span>
          </div>
        </div>

        <div className="mb-4 mt-4 h-px bg-border" />

        <div>
          <h3 className="mb-2 text-sm font-medium text-foreground">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {character.interests.map((interest) => (
              <span key={interest} className="rounded-full bg-primary/20 px-3 py-1 text-xs text-primary">
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
