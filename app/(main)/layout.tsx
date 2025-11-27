"use client"

import type React from "react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { SidebarProvider, useSidebar } from "@/lib/sidebar-context"
import { Sidebar } from "@/components/sidebar"
import { cn } from "@/lib/utils"

function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const { isCollapsed } = useSidebar()

  useEffect(() => {
    if (!user && !isLoading) {
      router.push("/")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main
        className={cn(
          "flex-1 transition-all duration-300",
          // Mobile: no margin (sidebar overlays)
          "ml-0",
          // Desktop: margin based on collapse state
          isCollapsed ? "lg:ml-20" : "lg:ml-64",
        )}
      >
        {children}
      </main>
    </div>
  )
}

function MainLayoutWithSidebar({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <MainLayoutContent>{children}</MainLayoutContent>
    </SidebarProvider>
  )
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <MainLayoutWithSidebar>{children}</MainLayoutWithSidebar>
    </AuthProvider>
  )
}
