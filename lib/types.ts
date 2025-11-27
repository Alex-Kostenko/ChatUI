export interface Character {
  id: string
  name: string
  avatar: string
  fullImage: string
  description: string
  age: number
  body: string
  personality: string
  occupation: string
  interests: string[]
  isOnline: boolean
}

export interface Message {
  id: string
  content: string
  sender: "user" | "character"
  timestamp: Date
  image?: string
  type?: "text" | "photo-request" | "photo-response"
}

export interface Chat {
  id: string
  character: Character
  messages: Message[]
  lastMessage?: Message
}

export interface Story {
  id: string
  characterId: string
  characterName: string
  characterAvatar: string
  videoUrl: string
  viewed: boolean
}

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  isPremium?: boolean
  premiumUntil?: Date
  tokens?: number
  bio?: string
  joinedAt?: Date
}

export interface PricingPlan {
  id: string
  name: string
  duration: string
  price: number
  originalPrice: number
  discount: number
  isBestChoice?: boolean
}
