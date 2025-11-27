"use server"

import type { User } from "@/lib/types"

export async function loginAction(
  email: string,
  password: string,
): Promise<{ success: boolean; user?: User; error?: string }> {
  // Simulate server delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  if (!email || password.length < 6) {
    return { success: false, error: "Invalid credentials" }
  }

  const user: User = {
    id: crypto.randomUUID(),
    email,
    name: email.split("@")[0],
    avatar: "/diverse-user-avatars.png",
  }

  return { success: true, user }
}

export async function registerAction(
  email: string,
  password: string,
  name: string,
): Promise<{ success: boolean; user?: User; error?: string }> {
  // Simulate server delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  if (!email || password.length < 6 || !name) {
    return { success: false, error: "Please fill all fields correctly" }
  }

  const user: User = {
    id: crypto.randomUUID(),
    email,
    name,
    avatar: "/diverse-user-avatars.png",
  }

  return { success: true, user }
}
