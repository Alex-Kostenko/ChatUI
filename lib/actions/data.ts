"use server"

import { characters, stories as storiesData, sliderImages, pricingPlans, premiumBenefits } from "@/lib/mock-data"
import type { Character, Story, PricingPlan } from "@/lib/types"

export async function getCharacters(): Promise<Character[]> {
  return characters
}

export async function getStories(): Promise<Story[]> {
  return storiesData
}

export async function getSliderImages(): Promise<string[]> {
  return sliderImages
}

export async function getCharacterById(id: string): Promise<Character | undefined> {
  return characters.find((c) => c.id === id)
}

export async function searchCharacters(query: string, category: string): Promise<Character[]> {
  return characters.filter((character) => {
    const matchesSearch =
      character.name.toLowerCase().includes(query.toLowerCase()) ||
      character.description.toLowerCase().includes(query.toLowerCase())

    const matchesCategory =
      category === "All" ||
      (category === "Online" && character.isOnline) ||
      category === "Popular" ||
      category === "New" ||
      category === "Featured"

    return matchesSearch && matchesCategory
  })
}

export async function getPricingPlans(): Promise<PricingPlan[]> {
  return pricingPlans
}

export async function getPremiumBenefits(): Promise<string[]> {
  return premiumBenefits
}

export async function requestPhotoFromCharacter(characterId: string, requestType: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const photoTypes: Record<string, string> = {
    selfie: "/anime-girl-selfie-cute.jpg",
    fullbody: "/anime-girl-full-body-pose.jpg",
    casual: "/anime-girl-casual-outfit.jpg",
    dress: "/anime-girl-elegant-dress.jpg",
  }

  return photoTypes[requestType] || photoTypes.selfie
}
