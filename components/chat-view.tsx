"use client"

import { useState } from "react"
import type { Chat } from "@/lib/types"
import { ChatHeader } from "./chat/chat-header"
import { ChatMessages } from "./chat/chat-messages"
import { ChatInput } from "./chat/chat-input"
import { PhotoRequestModal } from "./chat/photo-request-modal"
import { requestPhotoFromCharacter } from "@/lib/actions/data"

interface ChatViewProps {
  chat: Chat
  onSendMessage: (content: string, image?: string) => void
  onBack?: () => void
  onToggleCharacterSidebar?: () => void
}

export function ChatView({ chat, onSendMessage, onBack, onToggleCharacterSidebar }: ChatViewProps) {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)

  const handlePhotoRequest = async (type: string) => {
    // Send request message from user
    onSendMessage(`Can you send me a ${type} photo?`)

    // Simulate AI response with photo
    setTimeout(async () => {
      const photoUrl = await requestPhotoFromCharacter(chat.character.id, type)
      // This would trigger an AI response in a real implementation
    }, 500)
  }

  return (
    <div className="flex h-full flex-col">
      <ChatHeader character={chat.character} onBack={onBack} onToggleCharacterSidebar={onToggleCharacterSidebar} />

      <ChatMessages messages={chat.messages} />

      <ChatInput onSendMessage={onSendMessage} onRequestPhoto={() => setIsPhotoModalOpen(true)} />

      <PhotoRequestModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        onRequest={handlePhotoRequest}
        characterName={chat.character.name}
      />
    </div>
  )
}
