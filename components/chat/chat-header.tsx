"use client"

import { ArrowLeft, User } from "lucide-react"
import type { Character } from "@/lib/types"

interface ChatHeaderProps {
  character: Character
  onBack?: () => void
  onToggleCharacterSidebar?: () => void
}

export function ChatHeader({ character, onBack, onToggleCharacterSidebar }: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-2 border-b border-border bg-card p-3 lg:gap-3 lg:p-4">
      {onBack && (
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-card-hover hover:text-foreground lg:hidden"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}

      <button onClick={onToggleCharacterSidebar} className="flex items-center gap-3 xl:cursor-default">
        <img
          src={character.avatar || "/placeholder.svg"}
          alt={character.name}
          className="h-9 w-9 rounded-full object-cover lg:h-10 lg:w-10"
        />
        <div className="text-left">
          <h2 className="text-sm font-semibold text-foreground lg:text-base">{character.name}</h2>
          <p className="text-xs text-muted">{character.isOnline ? "Online" : "Offline"}</p>
        </div>
      </button>

      <button
        onClick={onToggleCharacterSidebar}
        className="ml-auto flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-card-hover hover:text-foreground xl:hidden"
      >
        <User className="h-5 w-5" />
      </button>
    </div>
  )
}
