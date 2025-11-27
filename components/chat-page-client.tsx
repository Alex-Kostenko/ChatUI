"use client"

import { useState, useEffect } from "react"
import { ChatList } from "@/components/chat-list"
import { ChatView } from "@/components/chat-view"
import { CharacterSidebar } from "@/components/character-sidebar"
import { MessageCircle } from "lucide-react"
import type { Chat, Message, Character } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ChatPageClientProps {
  characters: Character[]
}

export function ChatPageClient({ characters }: ChatPageClientProps) {
  const [chats, setChats] = useState<Chat[]>([])
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
  const [showChatList, setShowChatList] = useState(true)
  const [showCharacterSidebar, setShowCharacterSidebar] = useState(false)

  useEffect(() => {
    const savedChats = localStorage.getItem("candy-chats")
    if (savedChats) {
      setChats(JSON.parse(savedChats))
    } else {
      const initial = createInitialChats(characters)
      setChats(initial)
      localStorage.setItem("candy-chats", JSON.stringify(initial))
    }

    const newCharacter = localStorage.getItem("new-chat-character")
    if (newCharacter) {
      const character: Character = JSON.parse(newCharacter)
      localStorage.removeItem("new-chat-character")

      setChats((prev) => {
        const existingChat = prev.find((c) => c.character.id === character.id)
        if (existingChat) {
          setSelectedChatId(existingChat.id)
          setShowChatList(false)
          return prev
        }

        const newChat: Chat = {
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

        setSelectedChatId(newChat.id)
        setShowChatList(false)
        const updated = [newChat, ...prev]
        localStorage.setItem("candy-chats", JSON.stringify(updated))
        return updated
      })
    }
  }, [characters])

  const selectedChat = chats.find((c) => c.id === selectedChatId)

  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId)
    setShowChatList(false)
  }

  const handleBackToList = () => {
    setShowChatList(true)
    setSelectedChatId(null)
  }

  const handleSendMessage = (content: string, image?: string) => {
    if (!selectedChatId) return

    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
      image,
    }

    setChats((prev) => {
      const updated = prev.map((chat) => {
        if (chat.id === selectedChatId) {
          const updatedMessages = [...chat.messages, newMessage]

          setTimeout(
            () => {
              const reply: Message = {
                id: (Date.now() + 1).toString(),
                content: getRandomReply(chat.character.name),
                sender: "character",
                timestamp: new Date(),
              }

              setChats((p) => {
                const u = p.map((c) => {
                  if (c.id === selectedChatId) {
                    return {
                      ...c,
                      messages: [...c.messages, reply],
                      lastMessage: reply,
                    }
                  }
                  return c
                })
                localStorage.setItem("candy-chats", JSON.stringify(u))
                return u
              })
            },
            1000 + Math.random() * 2000,
          )

          return {
            ...chat,
            messages: updatedMessages,
            lastMessage: newMessage,
          }
        }
        return chat
      })

      localStorage.setItem("candy-chats", JSON.stringify(updated))
      return updated
    })
  }

  return (
    <div className="flex h-screen pt-14 lg:pt-0">
      {/* Chat List - Full screen on mobile, sidebar on desktop */}
      <div
        className={cn(
          "h-full flex-shrink-0 border-r border-border bg-card transition-all",
          // Mobile: full width or hidden
          showChatList ? "w-full" : "hidden",
          // Desktop: always visible sidebar
          "lg:block lg:w-72 xl:w-80",
        )}
      >
        <ChatList chats={chats} selectedChatId={selectedChatId} onSelectChat={handleSelectChat} />
      </div>

      {/* Chat View */}
      <div
        className={cn(
          "h-full flex-1",
          // Mobile: full width or hidden
          showChatList ? "hidden" : "w-full",
          // Desktop: always visible
          "lg:block",
        )}
      >
        {selectedChat ? (
          <ChatView
            chat={selectedChat}
            onSendMessage={handleSendMessage}
            onBack={handleBackToList}
            onToggleCharacterSidebar={() => setShowCharacterSidebar(!showCharacterSidebar)}
          />
        ) : (
          <div className="hidden h-full flex-col items-center justify-center text-muted lg:flex">
            <MessageCircle className="mb-4 h-16 w-16" />
            <p className="text-lg">Select a chat to start messaging</p>
          </div>
        )}
      </div>

      {/* Character Sidebar - Desktop only by default, toggleable on tablet */}
      {selectedChat && (
        <>
          {/* Desktop sidebar */}
          <div className="hidden h-full w-72 flex-shrink-0 xl:block xl:w-80">
            <CharacterSidebar character={selectedChat.character} />
          </div>

          {/* Mobile/Tablet overlay sidebar */}
          {showCharacterSidebar && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/50 xl:hidden"
                onClick={() => setShowCharacterSidebar(false)}
              />
              <div className="fixed right-0 top-0 z-50 h-full w-80 max-w-full xl:hidden">
                <CharacterSidebar character={selectedChat.character} onClose={() => setShowCharacterSidebar(false)} />
              </div>
            </>
          )}
        </>
      )}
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
