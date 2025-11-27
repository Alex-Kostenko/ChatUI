"use client"

import { useState } from "react"
import { Search, Filter, SlidersHorizontal } from "lucide-react"
import { CharacterList } from "@/components/character-list"
import type { Character } from "@/lib/types"
import { cn } from "@/lib/utils"

const categories = ["All", "Popular", "New", "Online", "Featured"]

interface DiscoverPageClientProps {
  characters: Character[]
}

export function DiscoverPageClient({ characters }: DiscoverPageClientProps) {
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

  return (
    <div className="min-h-screen p-4 pt-16 lg:p-6 lg:pt-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 lg:mb-8">
          <h1 className="mb-2 text-xl font-bold text-foreground lg:text-2xl">Discover Characters</h1>
          <p className="text-sm text-muted lg:text-base">Find your perfect AI companion from our collection</p>
        </div>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:mb-6 lg:gap-4">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search characters..."
              className="w-full rounded-xl bg-card py-2.5 pl-10 pr-4 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary lg:py-3"
            />
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 rounded-xl bg-card px-3 py-2.5 text-sm text-muted transition-colors hover:bg-card-hover hover:text-foreground lg:px-4 lg:py-3">
              <Filter className="h-4 w-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-card px-3 py-2.5 text-sm text-muted transition-colors hover:bg-card-hover hover:text-foreground lg:px-4 lg:py-3">
              <SlidersHorizontal className="h-4 w-4" />
              Sort
            </button>
          </div>
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-2 lg:mb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors lg:px-4 lg:py-2",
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
          <CharacterList characters={filteredCharacters} />
        ) : (
          <div className="flex h-64 flex-col items-center justify-center text-muted">
            <Search className="mb-4 h-12 w-12" />
            <p className="text-lg">No characters found</p>
            <p className="text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
