"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Heart, MessageCircle, Gift, Users, Send, X } from "lucide-react"
import type { Character } from "@/lib/types"
import { cn } from "@/lib/utils"

interface StreamPageClientProps {
  character: Character
}

interface StreamMessage {
  id: string
  username: string
  message: string
  isGift?: boolean
}

export function StreamPageClient({ character }: StreamPageClientProps) {
  const router = useRouter()
  const [isLiked, setIsLiked] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<StreamMessage[]>([
    { id: "1", username: "user123", message: "Hi everyone!" },
    { id: "2", username: "fan_girl", message: "You look amazing today!" },
    { id: "3", username: "supporter", message: "Love your streams!", isGift: true },
    { id: "4", username: "newbie", message: "First time here, hello!" },
  ])
  const [showGifts, setShowGifts] = useState(false)
  const [viewerCount] = useState(Math.floor(Math.random() * 500 + 100))

  const handleSendMessage = () => {
    if (!message.trim()) return
    setMessages((prev) => [...prev, { id: Date.now().toString(), username: "You", message: message.trim() }])
    setMessage("")
  }

  const handleStartChat = () => {
    localStorage.setItem("new-chat-character", JSON.stringify(character))
    router.push("/chat")
  }

  const gifts = [
    { id: "1", name: "Rose", emoji: "🌹", price: 10 },
    { id: "2", name: "Heart", emoji: "💖", price: 20 },
    { id: "3", name: "Star", emoji: "⭐", price: 50 },
    { id: "4", name: "Crown", emoji: "👑", price: 100 },
    { id: "5", name: "Diamond", emoji: "💎", price: 200 },
  ]

  const sendGift = (gift: (typeof gifts)[0]) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), username: "You", message: `sent ${gift.emoji} ${gift.name}`, isGift: true },
    ])
    setShowGifts(false)
  }

  return (
    <div className="flex h-screen flex-col bg-background lg:flex-row">
      {/* Video section */}
      <div className="relative flex-1">
        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        {/* Stream video (placeholder) */}
        <div className="relative h-full w-full">
          <img
            src={character.fullImage || "/placeholder.svg"}
            alt={character.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

          {/* Live indicator */}
          <div className="absolute left-4 top-16 flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full bg-red-500 px-3 py-1 text-sm font-medium text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
              LIVE
            </div>
            <div className="flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-sm text-white backdrop-blur-sm">
              <Users className="h-4 w-4" />
              {viewerCount}
            </div>
          </div>

          {/* Streamer info */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div className="flex items-center gap-3">
              <img
                src={character.avatar || "/placeholder.svg"}
                alt={character.name}
                className="h-12 w-12 rounded-full border-2 border-primary object-cover"
              />
              <div>
                <h2 className="text-lg font-semibold text-white">{character.name}</h2>
                <p className="text-sm text-white/70">{character.occupation}</p>
              </div>
            </div>

            {/* Action buttons - desktop */}
            <div className="hidden items-center gap-2 lg:flex">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full transition-colors",
                  isLiked ? "bg-red-500 text-white" : "bg-black/50 text-white backdrop-blur-sm hover:bg-black/70",
                )}
              >
                <Heart className={cn("h-6 w-6", isLiked && "fill-current")} />
              </button>
              <button
                onClick={() => setShowGifts(true)}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
              >
                <Gift className="h-6 w-6" />
              </button>
              <button
                onClick={handleStartChat}
                className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" />
                Chat
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat section */}
      <div className="flex h-80 flex-col border-t border-border bg-card lg:h-full lg:w-80 lg:border-l lg:border-t-0 xl:w-96">
        {/* Chat header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="font-semibold text-foreground">Live Chat</h3>
          <span className="text-sm text-muted">{messages.length} messages</span>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div key={msg.id} className="flex items-start gap-2">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-card-hover text-xs font-medium text-muted">
                {msg.username[0].toUpperCase()}
              </div>
              <div>
                <span className="text-sm font-medium text-primary">{msg.username}</span>
                <p className={cn("text-sm text-foreground", msg.isGift && "text-yellow-400")}>{msg.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile action buttons */}
        <div className="flex items-center gap-2 border-t border-border p-3 lg:hidden">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
              isLiked ? "bg-red-500 text-white" : "bg-card-hover text-muted",
            )}
          >
            <Heart className={cn("h-5 w-5", isLiked && "fill-current")} />
          </button>
          <button
            onClick={() => setShowGifts(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-card-hover text-muted transition-colors hover:text-foreground"
          >
            <Gift className="h-5 w-5" />
          </button>
          <button
            onClick={handleStartChat}
            className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            <MessageCircle className="h-4 w-4" />
            Chat
          </button>
        </div>

        {/* Message input */}
        <div className="flex items-center gap-2 border-t border-border p-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Say something..."
            className="flex-1 rounded-full bg-card-hover px-4 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Gift modal */}
      {showGifts && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
          <div className="w-full max-w-sm rounded-t-2xl bg-card p-4 sm:rounded-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Send a Gift</h3>
              <button
                onClick={() => setShowGifts(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-card-hover text-muted transition-colors hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {gifts.map((gift) => (
                <button
                  key={gift.id}
                  onClick={() => sendGift(gift)}
                  className="flex flex-col items-center gap-1 rounded-xl bg-card-hover p-3 transition-colors hover:bg-primary/20"
                >
                  <span className="text-2xl">{gift.emoji}</span>
                  <span className="text-xs text-muted">{gift.price}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
