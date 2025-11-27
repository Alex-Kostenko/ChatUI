"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { ProfileHeader } from "./profile-header"
import { ProfileStats } from "./profile-stats"
import { ProfileForm } from "./profile-form"
import { Crown, Settings, Shield } from "lucide-react"
import Link from "next/link"

export function ProfilePageClient() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [localUser, setLocalUser] = useState(user)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
    setLocalUser(user)
  }, [user, isLoading, router])

  if (isLoading || !localUser) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <ProfileHeader user={localUser} />

        <ProfileStats chatsCount={3} messagesCount={47} tokensCount={localUser.tokens || 100} />

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Edit Profile</h2>
          <ProfileForm user={localUser} onUpdate={(data) => setLocalUser({ ...localUser, ...data })} />
        </div>

        <div className="space-y-3">
          <Link
            href="/premium"
            className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-card-hover"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
              <Crown className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">Upgrade to Premium</p>
              <p className="text-sm text-muted">Unlock all features and benefits</p>
            </div>
          </Link>

          <button className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-card-hover">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-card-hover">
              <Settings className="h-5 w-5 text-muted" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">Settings</p>
              <p className="text-sm text-muted">Manage your account settings</p>
            </div>
          </button>

          <button className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-card-hover">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-card-hover">
              <Shield className="h-5 w-5 text-muted" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">Privacy & Security</p>
              <p className="text-sm text-muted">Manage your privacy settings</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
