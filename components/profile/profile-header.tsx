"use client"

import type React from "react"

import { Camera } from "lucide-react"
import type { User } from "@/lib/types"

interface ProfileHeaderProps {
  user: User
  onAvatarChange?: (file: File) => void
}

export function ProfileHeader({ user, onAvatarChange }: ProfileHeaderProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && onAvatarChange) {
      onAvatarChange(file)
    }
  }

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative">
        <div className="h-24 w-24 overflow-hidden rounded-full bg-card-hover lg:h-32 lg:w-32">
          {user.avatar ? (
            <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-muted lg:text-4xl">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <label className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-white hover:bg-primary-hover">
          <Camera className="h-4 w-4" />
          <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        </label>
      </div>

      <h1 className="mt-4 text-xl font-bold text-foreground lg:text-2xl">{user.name}</h1>
      <p className="text-sm text-muted">{user.email}</p>

      {user.isPremium && (
        <span className="mt-2 rounded-full bg-primary/20 px-3 py-1 text-sm font-medium text-primary">
          Premium Member
        </span>
      )}
    </div>
  )
}
