import { getPricingPlans, getPremiumBenefits } from "@/lib/actions/data"
import { PremiumPageClient } from "@/components/premium/premium-page-client"

export default async function PremiumPage() {
  const [plans, benefits] = await Promise.all([getPricingPlans(), getPremiumBenefits()])

  return <PremiumPageClient plans={plans} benefits={benefits} />
}
