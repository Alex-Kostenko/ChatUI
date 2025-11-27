import { Check } from "lucide-react"

interface BenefitsListProps {
  benefits: string[]
}

export function BenefitsList({ benefits }: BenefitsListProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-foreground">Premium Benefits</h3>
      <ul className="space-y-2">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-center gap-2">
            <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/20">
              <Check className="h-3 w-3 text-primary" />
            </div>
            <span className="text-sm text-foreground">{benefit}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
