"use client"

import type { Chat } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ChatListProps {
  chats: Chat[]
  selectedChatId: string | null
  onSelectChat: (chatId: string) => void
}

export function ChatList({ chats, selectedChatId, onSelectChat }: ChatListProps) {
  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, "0")
    const minutes = date.getMinutes().toString().padStart(2, "0")
    return `${hours}:${minutes}`
  }

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border p-4 pt-16 lg:pt-4">
        <h2 className="text-lg font-semibold text-foreground">Chats</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="flex h-full items-center justify-center p-4 text-center text-muted">
            <p>No chats yet. Start a conversation from the Home page!</p>
          </div>
        ) : (
          chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => onSelectChat(chat.id)}
              className={cn(
                "flex w-full items-center gap-3 border-b border-border p-3 text-left transition-colors hover:bg-card-hover lg:p-4",
                selectedChatId === chat.id && "bg-card-hover",
              )}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={chat.character.avatar || "/placeholder.svg"}
                  alt={chat.character.name}
                  className="h-11 w-11 rounded-full object-cover lg:h-12 lg:w-12"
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
                  <h3 className="text-sm font-medium text-foreground lg:text-base">{chat.character.name}</h3>
                  {chat.lastMessage && (
                    <span className="text-xs text-muted">{formatTime(new Date(chat.lastMessage.timestamp))}</span>
                  )}
                </div>
                {chat.lastMessage && (
                  <p className="truncate text-xs text-muted lg:text-sm">
                    {chat.lastMessage.sender === "user" ? "You: " : ""}
                    {chat.lastMessage.content}
                  </p>
                )}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
