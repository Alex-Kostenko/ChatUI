"use client"

import { useState } from "react"
import Link from "next/link"
import { X, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import type { Story, Character } from "@/lib/types"
import { cn } from "@/lib/utils"

interface StoriesProps {
  stories: Story[]
  characters: Character[]
  onStoryViewed: (storyId: string) => void
}

export function Stories({ stories, characters, onStoryViewed }: StoriesProps) {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null)

  const openStory = (index: number) => {
    setSelectedStoryIndex(index)
    onStoryViewed(stories[index].id)
  }

  const closeStory = () => {
    setSelectedStoryIndex(null)
  }

  const prevStory = () => {
    if (selectedStoryIndex !== null && selectedStoryIndex > 0) {
      const newIndex = selectedStoryIndex - 1
      setSelectedStoryIndex(newIndex)
      onStoryViewed(stories[newIndex].id)
    }
  }

  const nextStory = () => {
    if (selectedStoryIndex !== null && selectedStoryIndex < stories.length - 1) {
      const newIndex = selectedStoryIndex + 1
      setSelectedStoryIndex(newIndex)
      onStoryViewed(stories[newIndex].id)
    }
  }

  const currentStory = selectedStoryIndex !== null ? stories[selectedStoryIndex] : null

  return (
    <>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {stories.map((story, index) => (
          <button
            key={story.id}
            onClick={() => openStory(index)}
            className="flex flex-shrink-0 flex-col items-center gap-2"
          >
            <div
              className={cn(
                "rounded-full p-[3px]",
                story.viewed ? "bg-muted" : "bg-gradient-to-tr from-primary to-pink-400",
              )}
            >
              <div className="rounded-full bg-background p-[2px]">
                <img
                  src={story.characterAvatar || "/placeholder.svg?height=64&width=64&query=anime girl avatar"}
                  alt={story.characterName}
                  className="h-16 w-16 rounded-full object-cover"
                />
              </div>
            </div>
            <span className="w-16 truncate text-center text-xs text-muted">{story.characterName}</span>
          </button>
        ))}
      </div>

      {/* Story modal */}
      {selectedStoryIndex !== null && currentStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <button
            onClick={closeStory}
            className="absolute right-4 top-4 z-10 rounded-full bg-background/20 p-2 text-foreground backdrop-blur-sm transition-colors hover:bg-background/40"
          >
            <X className="h-6 w-6" />
          </button>

          {selectedStoryIndex > 0 && (
            <button
              onClick={prevStory}
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/20 p-3 text-foreground backdrop-blur-sm transition-colors hover:bg-background/40"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {selectedStoryIndex < stories.length - 1 && (
            <button
              onClick={nextStory}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/20 p-3 text-foreground backdrop-blur-sm transition-colors hover:bg-background/40"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}

          <div className="flex flex-col items-center px-4">
            <div className="mb-4 flex items-center gap-3">
              <img
                src={currentStory.characterAvatar || "/placeholder.svg?height=40&width=40&query=anime girl"}
                alt={currentStory.characterName}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="text-base font-medium text-foreground">{currentStory.characterName}</span>
              <Link
                href={`/chat/${currentStory.characterId}`}
                className="ml-2 flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-4 w-4" />
                Chat
              </Link>
            </div>

            <div className="relative aspect-[9/16] w-80 overflow-hidden rounded-2xl bg-card">
              <img
                src={currentStory.videoUrl || "/placeholder.svg?height=568&width=320&query=anime story content"}
                alt="Story content"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-background/30">
                <div className="h-full w-full animate-pulse bg-primary" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 flex gap-1">
            {stories.map((_, index) => (
              <div
                key={index}
                className={cn(
                  "h-1 w-8 rounded-full",
                  index === selectedStoryIndex
                    ? "bg-primary"
                    : index < selectedStoryIndex
                      ? "bg-foreground/70"
                      : "bg-foreground/30",
                )}
              />
            ))}
          </div>
        </div>
      )}
    </>
  )
}
