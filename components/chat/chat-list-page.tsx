"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import type { Chat, Character } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ChatListPageProps {
  characters: Character[]
}

export function ChatListPage({ characters }: ChatListPageProps) {
  const [chats, setChats] = useState<Chat[]>([])

  useEffect(() => {
    const savedChats = localStorage.getItem("candy-chats")
    if (savedChats) {
      setChats(JSON.parse(savedChats))
    } else {
      const initial = createInitialChats(characters)
      setChats(initial)
      localStorage.setItem("candy-chats", JSON.stringify(initial))
    }
  }, [characters])

  const formatTime = (date: Date) => {
    const d = new Date(date)
    const hours = d.getHours().toString().padStart(2, "0")
    const minutes = d.getMinutes().toString().padStart(2, "0")
    return `${hours}:${minutes}`
  }

  return (
    <div className="flex h-screen flex-col pt-14 lg:pt-0">
      <div className="border-b border-border p-4">
        <h2 className="text-lg font-semibold text-foreground">Chats</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="flex h-full items-center justify-center p-4 text-center text-muted">
            <p>No chats yet. Start a conversation from the Home page!</p>
          </div>
        ) : (
          <div className="grid gap-0 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {chats.map((chat) => (
              <Link
                key={chat.id}
                href={`/chat/${chat.character.id}`}
                className={cn(
                  "flex items-center gap-3 border-b border-border p-4 text-left transition-colors hover:bg-card-hover",
                  "md:border-r md:border-b",
                )}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={chat.character.avatar || "/placeholder.svg?height=48&width=48&query=anime girl avatar"}
                    alt={chat.character.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div
                    className={cn(
                      "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card",
                      chat.character.isOnline ? "bg-green-500" : "bg-muted",
                    )}
                  />
                </div>

                <div className="flex-1 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-medium text-foreground">{chat.character.name}</h3>
                    {chat.lastMessage && (
                      <span className="text-xs text-muted">{formatTime(chat.lastMessage.timestamp)}</span>
                    )}
                  </div>
                  {chat.lastMessage && (
                    <p className="truncate text-sm text-muted">
                      {chat.lastMessage.sender === "user" ? "You: " : ""}
                      {chat.lastMessage.content}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function createInitialChats(characters: Character[]): Chat[] {
  return characters.slice(0, 3).map((character) => ({
    id: `chat-${character.id}`,
    character,
    messages: [
      {
        id: "1",
        content: `Hi! I'm ${character.name}. Nice to meet you!`,
        sender: "character" as const,
        timestamp: new Date(Date.now() - 3600000),
      },
    ],
    lastMessage: {
      id: "1",
      content: `Hi! I'm ${character.name}. Nice to meet you!`,
      sender: "character" as const,
      timestamp: new Date(Date.now() - 3600000),
    },
  }))
}
