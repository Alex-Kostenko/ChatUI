"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Send, ImagePlus, X, Camera } from "lucide-react"

interface ChatInputProps {
  onSendMessage: (content: string, image?: string) => void
  onRequestPhoto?: () => void
}

export function ChatInput({ onSendMessage, onRequestPhoto }: ChatInputProps) {
  const [message, setMessage] = useState("")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSend = () => {
    if (message.trim() || selectedImage) {
      onSendMessage(message.trim(), selectedImage || undefined)
      setMessage("")
      setSelectedImage(null)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="border-t border-border bg-card p-3 lg:p-4">
      {selectedImage && (
        <div className="relative mb-3 inline-block">
          <img
            src={selectedImage || "/placeholder.svg"}
            alt="Selected"
            className="h-16 rounded-lg object-cover lg:h-20"
          />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-white"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 lg:gap-3">
        <input type="file" ref={fileInputRef} onChange={handleImageSelect} accept="image/*" className="hidden" />

        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-card-hover hover:text-foreground lg:h-10 lg:w-10"
        >
          <ImagePlus className="h-5 w-5" />
        </button>

        {onRequestPhoto && (
          <button
            onClick={onRequestPhoto}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/10 lg:h-10 lg:w-10"
            title="Request photo"
          >
            <Camera className="h-5 w-5" />
          </button>
        )}

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="flex-1 rounded-full bg-input px-3 py-2 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary lg:px-4 lg:text-base"
        />

        <button
          onClick={handleSend}
          disabled={!message.trim() && !selectedImage}
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-50 lg:h-10 lg:w-10"
        >
          <Send className="h-4 w-4 lg:h-5 lg:w-5" />
        </button>
      </div>
    </div>
  )
}
