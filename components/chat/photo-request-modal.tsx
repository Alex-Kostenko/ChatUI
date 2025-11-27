"use client"

import { X, Camera, User, Shirt, Sparkles } from "lucide-react"

interface PhotoRequestModalProps {
  isOpen: boolean
  onClose: () => void
  onRequest: (type: string) => void
  characterName: string
}

const photoOptions = [
  { id: "selfie", label: "Selfie", icon: Camera, description: "A cute selfie" },
  { id: "fullbody", label: "Full Body", icon: User, description: "Full body shot" },
  { id: "casual", label: "Casual", icon: Shirt, description: "Casual outfit" },
  { id: "dress", label: "Elegant", icon: Sparkles, description: "Elegant dress" },
]

export function PhotoRequestModal({ isOpen, onClose, onRequest, characterName }: PhotoRequestModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Request Photo from {characterName}</h3>
          <button onClick={onClose} className="text-muted hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-4 text-sm text-muted">What kind of photo would you like?</p>

        <div className="grid grid-cols-2 gap-3">
          {photoOptions.map(({ id, label, icon: Icon, description }) => (
            <button
              key={id}
              onClick={() => {
                onRequest(id)
                onClose()
              }}
              className="flex flex-col items-center gap-2 rounded-xl bg-card-hover p-4 transition-colors hover:bg-primary/20"
            >
              <Icon className="h-8 w-8 text-primary" />
              <span className="font-medium text-foreground">{label}</span>
              <span className="text-xs text-muted">{description}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
