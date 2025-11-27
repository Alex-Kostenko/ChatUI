"use client"

import { useState } from "react"
import type { PricingPlan } from "@/lib/types"
import { CountdownTimer } from "./countdown-timer"
import { PricingCard } from "./pricing-card"
import { BenefitsList } from "./benefits-list"
import { useAuth } from "@/lib/auth-context"
import { purchasePremium } from "@/lib/actions/user"
import { CreditCard } from "lucide-react"

interface PremiumPageClientProps {
  plans: PricingPlan[]
  benefits: string[]
}

export function PremiumPageClient({ plans, benefits }: PremiumPageClientProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>(plans[0]?.id || "yearly")
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()

  const saleEndDate = new Date()
  saleEndDate.setHours(saleEndDate.getHours() + 16)
  saleEndDate.setMinutes(saleEndDate.getMinutes() + 30)

  const handlePurchase = async () => {
    if (!user) return
    setIsLoading(true)
    try {
      await purchasePremium(user.id, selectedPlan)
      // Handle success - redirect or show message
    } finally {
      setIsLoading(false)
    }
  }

  const selectedPlanData = plans.find((p) => p.id === selectedPlan)

  return (
    <div className="min-h-screen bg-background">
      {/* Sale Banner */}
      <div className="bg-gradient-to-r from-primary/80 to-pink-600/80 p-3 lg:p-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 lg:gap-8">
          <h2 className="text-xl font-bold text-white lg:text-2xl">SPECIAL SALE</h2>
          <span className="rounded-md bg-primary px-3 py-1 text-sm font-bold text-white">70% OFF</span>
          <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary hover:bg-white/90">
            JOIN NOW
          </button>
          <CountdownTimer targetDate={saleEndDate} />
        </div>
      </div>

      <div className="mx-auto max-w-6xl p-4 lg:p-8">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-foreground lg:text-4xl">Choose your Plan</h1>
          <p className="text-muted">100% anonymous. You can cancel anytime.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left - Character Image */}
          <div className="hidden lg:block">
            <img
              src="/anime-girl-elegant-dress-promotional.jpg"
              alt="Premium character"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>

          {/* Center - Pricing */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-6 lg:hidden">
                <h2 className="mb-1 text-xl font-bold text-primary">Special Sale</h2>
                <p className="text-2xl font-bold text-foreground">for New Users</p>
                <p className="text-sm text-muted">
                  Discount ends soon. <span className="text-primary">Don't miss out!</span>
                </p>
              </div>

              <div className="hidden lg:mb-6 lg:block">
                <h2 className="mb-1 text-xl font-bold text-primary">Special Sale</h2>
                <p className="text-2xl font-bold text-foreground">for New Users</p>
                <p className="text-sm text-muted">
                  Discount ends soon. <span className="text-primary">Don't miss out!</span>
                </p>
              </div>

              <div className="space-y-3">
                {plans.map((plan) => (
                  <PricingCard
                    key={plan.id}
                    plan={plan}
                    isSelected={selectedPlan === plan.id}
                    onSelect={() => setSelectedPlan(plan.id)}
                  />
                ))}
              </div>

              <div className="mt-6 space-y-2 text-sm text-muted">
                <p className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  No adult transaction in your bank statement
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-primary">✓</span>
                  No hidden fees • Cancel subscription at any time
                </p>
              </div>

              <button
                onClick={handlePurchase}
                disabled={isLoading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-50"
              >
                <CreditCard className="h-5 w-5" />
                Pay with Credit / Debit Card
              </button>

              {selectedPlanData && selectedPlanData.duration === "year" && (
                <p className="mt-3 text-center text-sm text-muted">
                  Annual payment billed as €{(selectedPlanData.price * 12).toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {/* Right - Benefits */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <BenefitsList benefits={benefits} />
            </div>

            <img
              src="/anime-girl-cute-pose-promotional.jpg"
              alt="Premium character"
              className="hidden h-auto w-full rounded-2xl object-cover lg:block"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
