"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Chat, Message, Character } from "@/lib/types"
import { ChatHeader } from "./chat-header"
import { ChatMessages } from "./chat-messages"
import { ChatInput } from "./chat-input"
import { PhotoRequestModal } from "./photo-request-modal"
import { CharacterSidebar } from "@/components/character-sidebar"
import { cn } from "@/lib/utils"

interface ChatPageClientProps {
  character: Character
  allCharacters: Character[]
}

export function ChatPageClient({ character, allCharacters }: ChatPageClientProps) {
  const router = useRouter()
  const [chat, setChat] = useState<Chat | null>(null)
  const [chats, setChats] = useState<Chat[]>([])
  const [showCharacterSidebar, setShowCharacterSidebar] = useState(false)
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)

  useEffect(() => {
    const savedChats = localStorage.getItem("candy-chats")
    let parsedChats: Chat[] = savedChats ? JSON.parse(savedChats) : createInitialChats(allCharacters)

    // Find or create chat for this character
    let existingChat = parsedChats.find((c) => c.character.id === character.id)

    if (!existingChat) {
      existingChat = {
        id: `chat-${character.id}`,
        character,
        messages: [
          {
            id: "1",
            content: `Hi! I'm ${character.name}. Nice to meet you!`,
            sender: "character",
            timestamp: new Date(),
          },
        ],
        lastMessage: {
          id: "1",
          content: `Hi! I'm ${character.name}. Nice to meet you!`,
          sender: "character",
          timestamp: new Date(),
        },
      }
      parsedChats = [existingChat, ...parsedChats]
      localStorage.setItem("candy-chats", JSON.stringify(parsedChats))
    }

    setChats(parsedChats)
    setChat(existingChat)
  }, [character, allCharacters])

  const handleSendMessage = (content: string, image?: string) => {
    if (!chat) return

    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
      image,
    }

    const updatedChat = {
      ...chat,
      messages: [...chat.messages, newMessage],
      lastMessage: newMessage,
    }

    setChat(updatedChat)

    const updatedChats = chats.map((c) => (c.id === chat.id ? updatedChat : c))
    setChats(updatedChats)
    localStorage.setItem("candy-chats", JSON.stringify(updatedChats))

    // Simulate AI reply
    setTimeout(
      () => {
        const reply: Message = {
          id: (Date.now() + 1).toString(),
          content: getRandomReply(character.name),
          sender: "character",
          timestamp: new Date(),
        }

        setChat((prev) => {
          if (!prev) return prev
          const updated = {
            ...prev,
            messages: [...prev.messages, reply],
            lastMessage: reply,
          }

          setChats((prevChats) => {
            const newChats = prevChats.map((c) => (c.id === prev.id ? updated : c))
            localStorage.setItem("candy-chats", JSON.stringify(newChats))
            return newChats
          })

          return updated
        })
      },
      1000 + Math.random() * 2000,
    )
  }

  const handlePhotoRequest = async (type: string) => {
    handleSendMessage(`Can you send me a ${type} photo?`)
    setIsPhotoModalOpen(false)
  }

  if (!chat) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="flex h-screen pt-14 lg:pt-0">
      {/* Chat List Sidebar - Desktop only */}
      <div className="hidden h-full w-72 flex-shrink-0 border-r border-border bg-card lg:block xl:w-80">
        <div className="border-b border-border p-4">
          <h2 className="text-lg font-semibold text-foreground">Chats</h2>
        </div>
        <div className="h-[calc(100%-57px)] overflow-y-auto">
          {chats.map((c) => (
            <Link
              key={c.id}
              href={`/chat/${c.character.id}`}
              className={cn(
                "flex w-full items-center gap-3 border-b border-border p-4 text-left transition-colors hover:bg-card-hover",
                c.id === chat.id && "bg-card-hover",
              )}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={c.character.avatar || "/placeholder.svg?height=48&width=48&query=anime girl"}
                  alt={c.character.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div
                  className={cn(
                    "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card",
                    c.character.isOnline ? "bg-green-500" : "bg-muted",
                  )}
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <h3 className="text-base font-medium text-foreground">{c.character.name}</h3>
                {c.lastMessage && (
                  <p className="truncate text-sm text-muted">
                    {c.lastMessage.sender === "user" ? "You: " : ""}
                    {c.lastMessage.content}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex h-full flex-1 flex-col">
        <ChatHeader
          character={character}
          onBack={() => router.push("/chat")}
          onToggleCharacterSidebar={() => setShowCharacterSidebar(!showCharacterSidebar)}
        />
        <ChatMessages messages={chat.messages} />
        <ChatInput onSendMessage={handleSendMessage} onRequestPhoto={() => setIsPhotoModalOpen(true)} />
      </div>

      {/* Character Sidebar - Desktop */}
      <div className="hidden h-full w-72 flex-shrink-0 xl:block xl:w-80">
        <CharacterSidebar character={character} />
      </div>

      {/* Character Sidebar - Mobile/Tablet Overlay */}
      {showCharacterSidebar && (
        <>
          <div className="fixed inset-0 z-40 bg-black/50 xl:hidden" onClick={() => setShowCharacterSidebar(false)} />
          <div className="fixed right-0 top-0 z-50 h-full w-80 max-w-full xl:hidden">
            <CharacterSidebar character={character} onClose={() => setShowCharacterSidebar(false)} />
          </div>
        </>
      )}

      {/* Photo Request Modal */}
      <PhotoRequestModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        onRequest={handlePhotoRequest}
        characterName={character.name}
      />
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

function getRandomReply(name: string): string {
  const replies = [
    `That's so interesting! Tell me more about it.`,
    `I love talking with you! You always make my day brighter.`,
    `Hmm, let me think about that... Actually, I think you're right!`,
    `You're so sweet! I really enjoy our conversations.`,
    `That's a great point! I never thought about it that way.`,
    `Oh wow! I didn't know that. Thanks for sharing!`,
    `Hehe, you always know how to make me smile.`,
    `I was just thinking about you! What a coincidence.`,
  ]
  return replies[Math.floor(Math.random() * replies.length)]
}
