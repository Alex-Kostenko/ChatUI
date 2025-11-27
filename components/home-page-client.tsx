"use client"

import { useState } from "react"
import { HeroSlider } from "@/components/hero-slider"
import { Stories } from "@/components/stories"
import { LiveStreams } from "@/components/live-streams"
import { CharacterList } from "@/components/character-list"
import type { Character, Story } from "@/lib/types"

interface HomePageClientProps {
  initialStories: Story[]
  characters: Character[]
}

export function HomePageClient({ initialStories, characters }: HomePageClientProps) {
  const [stories, setStories] = useState<Story[]>(initialStories)

  const handleStoryViewed = (storyId: string) => {
    setStories((prev) => prev.map((story) => (story.id === storyId ? { ...story, viewed: true } : story)))
  }

  return (
    <div className="min-h-screen p-4 pt-16 lg:p-6 lg:pt-6">
      <div className="mx-auto max-w-7xl space-y-6 lg:space-y-8">
        <HeroSlider />

        <section>
          <h2 className="mb-3 text-base font-semibold text-foreground lg:mb-4 lg:text-lg">Stories</h2>
          <Stories stories={stories} characters={characters} onStoryViewed={handleStoryViewed} />
        </section>

        <section>
          <h2 className="mb-3 text-base font-semibold text-foreground lg:mb-4 lg:text-lg">Live Now</h2>
          <LiveStreams characters={characters} />
        </section>

        <section>
          <h2 className="mb-3 text-base font-semibold text-foreground lg:mb-4 lg:text-lg">Explore Characters</h2>
          <CharacterList characters={characters} />
        </section>
      </div>
    </div>
  )
}
