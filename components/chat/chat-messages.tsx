"use client"

import { useEffect, useRef } from "react"
import type { Message } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ChatMessagesProps {
  messages: Message[]
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, "0")
    const minutes = date.getMinutes().toString().padStart(2, "0")
    return `${hours}:${minutes}`
  }

  return (
    <div className="flex-1 overflow-y-auto p-3 lg:p-4">
      <div className="flex flex-col gap-3 lg:gap-4">
        {messages.map((msg) => (
          <div key={msg.id} className={cn("flex", msg.sender === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-3 py-2 lg:max-w-[70%] lg:px-4",
                msg.sender === "user" ? "bg-primary text-primary-foreground" : "bg-card text-foreground",
              )}
            >
              {msg.image && (
                <img
                  src={msg.image || "/placeholder.svg"}
                  alt="Attached"
                  className="mb-2 max-h-40 rounded-lg object-cover lg:max-h-48"
                />
              )}
              {msg.content && <p className="text-sm">{msg.content}</p>}
              <p
                className={cn(
                  "mt-1 text-right text-xs",
                  msg.sender === "user" ? "text-primary-foreground/70" : "text-muted",
                )}
              >
                {formatTime(new Date(msg.timestamp))}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}
