"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, MessageCircle, Compass, LogOut, User, ChevronLeft, ChevronRight, Menu, X, Crown } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { useSidebar } from "@/lib/sidebar-context"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/chat", icon: MessageCircle, label: "Chat" },
  { href: "/discover", icon: Compass, label: "Discover" },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const { isCollapsed, isMobileOpen, toggleCollapse, toggleMobile, closeMobile } = useSidebar()

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleMobile}
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl bg-card text-foreground lg:hidden"
        aria-label="Toggle menu"
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile overlay */}
      {isMobileOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={closeMobile} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-border bg-card transition-all duration-300",
          isCollapsed ? "lg:w-20" : "lg:w-64",
          isMobileOpen ? "w-64 translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo section */}
        <div className="flex h-16 items-center border-b border-border px-4">
          <div className={cn("flex w-full items-center", isCollapsed ? "lg:justify-center" : "justify-between")}>
            <Link href="/home" className="flex items-center gap-3" onClick={closeMobile}>
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary">
                <span className="text-lg font-bold text-primary-foreground">C</span>
              </div>
              {(!isCollapsed || isMobileOpen) && (
                <span
                  className={cn("text-lg font-semibold text-foreground", isCollapsed && !isMobileOpen && "lg:hidden")}
                >
                  Candy AI
                </span>
              )}
            </Link>

            {!isCollapsed && (
              <button
                onClick={toggleCollapse}
                className="hidden h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-card-hover hover:text-foreground lg:flex"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
          </div>

          {isCollapsed && (
            <button
              onClick={toggleCollapse}
              className="absolute -right-3 top-6 hidden h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-muted transition-colors hover:bg-card-hover hover:text-foreground lg:flex"
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col gap-2 p-4">
          {navItems.map(({ href, icon: Icon, label }) => {
            const isActive = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                onClick={closeMobile}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-3 transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted hover:bg-card-hover hover:text-foreground",
                  isCollapsed && !isMobileOpen && "lg:justify-center lg:px-0",
                )}
                title={isCollapsed && !isMobileOpen ? label : undefined}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {(!isCollapsed || isMobileOpen) && (
                  <span className={cn(isCollapsed && !isMobileOpen && "lg:hidden")}>{label}</span>
                )}
              </Link>
            )
          })}

          <Link
            href="/premium"
            onClick={closeMobile}
            className={cn(
              "group flex items-center gap-3 rounded-xl px-3 py-3 transition-all",
              "bg-gradient-to-r from-primary to-pink-500 text-white hover:opacity-90",
              isCollapsed && !isMobileOpen && "lg:justify-center lg:px-0",
            )}
            title={isCollapsed && !isMobileOpen ? "Premium" : undefined}
          >
            <Crown className="h-5 w-5 flex-shrink-0" />
            {(!isCollapsed || isMobileOpen) && (
              <span className={cn(isCollapsed && !isMobileOpen && "lg:hidden")}>Premium</span>
            )}
          </Link>
        </nav>

        {/* User section */}
        {user && (
          <div className="border-t border-border p-4">
            <Link
              href="/profile"
              onClick={closeMobile}
              className={cn(
                "mb-3 flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-card-hover",
                isCollapsed && !isMobileOpen && "lg:justify-center lg:p-0",
              )}
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-card-hover">
                <User className="h-5 w-5 text-muted" />
              </div>
              {(!isCollapsed || isMobileOpen) && (
                <div className={cn("overflow-hidden", isCollapsed && !isMobileOpen && "lg:hidden")}>
                  <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted">{user.email}</p>
                </div>
              )}
            </Link>

            <button
              onClick={() => {
                logout()
                closeMobile()
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-muted transition-colors hover:bg-card-hover hover:text-foreground",
                isCollapsed && !isMobileOpen && "lg:justify-center lg:px-0",
              )}
              title={isCollapsed && !isMobileOpen ? "Logout" : undefined}
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              {(!isCollapsed || isMobileOpen) && (
                <span className={cn(isCollapsed && !isMobileOpen && "lg:hidden")}>Logout</span>
              )}
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
