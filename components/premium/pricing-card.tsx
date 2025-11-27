"use client"

import type { PricingPlan } from "@/lib/types"
import { cn } from "@/lib/utils"

interface PricingCardProps {
  plan: PricingPlan
  isSelected: boolean
  onSelect: () => void
}

export function PricingCard({ plan, isSelected, onSelect }: PricingCardProps) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "relative w-full rounded-xl border-2 p-4 text-left transition-all",
        isSelected ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50",
        plan.isBestChoice && "ring-2 ring-primary ring-offset-2 ring-offset-background",
      )}
    >
      {plan.isBestChoice && (
        <span className="absolute -top-3 left-4 rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">
          BEST CHOICE
        </span>
      )}

      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-foreground">{plan.name}</p>
          {plan.discount > 0 && <p className="text-sm text-primary">{plan.discount}% OFF</p>}
        </div>

        <div className="text-right">
          {plan.discount > 0 && <p className="text-sm text-muted line-through">€{plan.originalPrice.toFixed(2)}</p>}
          <p className="text-2xl font-bold text-foreground">
            €{plan.price.toFixed(2)}
            <span className="text-sm font-normal text-muted">/month</span>
          </p>
        </div>
      </div>
    </button>
  )
}
