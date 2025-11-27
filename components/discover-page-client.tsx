"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, Filter, SlidersHorizontal } from "lucide-react"
import { CharacterList } from "@/components/character-list"
import type { Character } from "@/lib/types"
import { cn } from "@/lib/utils"

const categories = ["All", "Popular", "New", "Online", "Featured"]

interface DiscoverPageClientProps {
  characters: Character[]
}

export function DiscoverPageClient({ characters }: DiscoverPageClientProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredCharacters = characters.filter((character) => {
    const matchesSearch =
      character.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      character.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Online" && character.isOnline) ||
      selectedCategory === "Popular" ||
      selectedCategory === "New" ||
      selectedCategory === "Featured"

    return matchesSearch && matchesCategory
  })

  const handleStartChat = (character: Character) => {
    localStorage.setItem("new-chat-character", JSON.stringify(character))
    router.push("/chat")
  }

  return (
    <div className="min-h-screen p-4 pt-16 lg:p-6 lg:pt-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 lg:mb-8">
          <h1 className="mb-1 text-xl font-bold text-foreground lg:mb-2 lg:text-2xl">Discover Characters</h1>
          <p className="text-sm text-muted lg:text-base">Find your perfect AI companion from our collection</p>
        </div>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:mb-6 lg:gap-4">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted lg:h-5 lg:w-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search characters..."
              className="w-full rounded-xl bg-card py-2.5 pl-9 pr-4 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary lg:py-3 lg:pl-10 lg:text-base"
            />
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 rounded-xl bg-card px-3 py-2.5 text-sm text-muted transition-colors hover:bg-card-hover hover:text-foreground lg:gap-2 lg:px-4 lg:py-3">
              <Filter className="h-4 w-4" />
              <span className="hidden sm:inline">Filter</span>
            </button>
            <button className="flex items-center gap-1.5 rounded-xl bg-card px-3 py-2.5 text-sm text-muted transition-colors hover:bg-card-hover hover:text-foreground lg:gap-2 lg:px-4 lg:py-3">
              <SlidersHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">Sort</span>
            </button>
          </div>
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-2 lg:mb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors lg:px-4 lg:py-2 lg:text-sm",
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted hover:bg-card-hover hover:text-foreground",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredCharacters.length > 0 ? (
          <CharacterList characters={filteredCharacters} onStartChat={handleStartChat} />
        ) : (
          <div className="flex h-64 flex-col items-center justify-center text-muted">
            <Search className="mb-4 h-10 w-10 lg:h-12 lg:w-12" />
            <p className="text-base lg:text-lg">No characters found</p>
            <p className="text-xs lg:text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
