import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowLeft } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { plans, type PlanType, type BillingCycle, getAnnualSavingsPercent } from '@/lib/subscription'
import { PricingFAQ } from './PricingFAQ'
import { FeatureComparison } from './FeatureComparison'
import { cn } from '@/lib/utils'

interface PricingPageProps {
  currentPlan?: PlanType
  onSelectPlan: (planId: PlanType, cycle: BillingCycle) => void
  onBack?: () => void
}

export function PricingPage({ currentPlan = 'free', onSelectPlan, onBack }: PricingPageProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual')

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-muted/20 to-background">
      {onBack && (
        <div className="container max-w-7xl mx-auto px-4 pt-8">
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>
      )}

      <div className="container max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Start free, upgrade when you're ready
          </p>

          <div className="flex items-center justify-center gap-4 mb-4">
            <Label htmlFor="billing-toggle" className={cn(
              "text-base font-medium transition-colors",
              billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'
            )}>
              Monthly
            </Label>
            <Switch
              id="billing-toggle"
              checked={billingCycle === 'annual'}
              onCheckedChange={(checked) => setBillingCycle(checked ? 'annual' : 'monthly')}
            />
            <Label htmlFor="billing-toggle" className={cn(
              "text-base font-medium transition-colors",
              billingCycle === 'annual' ? 'text-foreground' : 'text-muted-foreground'
            )}>
              Annual
            </Label>
            {billingCycle === 'annual' && (
              <Badge variant="secondary" className="ml-2">
                Save 17%
              </Badge>
            )}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {plans.map((plan, index) => {
            const isCurrentPlan = plan.id === currentPlan
            const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice
            const monthlyPrice = billingCycle === 'annual' ? Math.round(plan.annualPrice / 12) : plan.monthlyPrice
            const savingsPercent = getAnnualSavingsPercent(plan.id)

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn(
                  "relative p-6 h-full flex flex-col transition-all duration-300",
                  plan.highlighted && "border-primary shadow-lg scale-105 bg-gradient-to-b from-primary/5 to-transparent",
                  !plan.highlighted && "hover:shadow-md hover:-translate-y-1"
                )}>
                  {plan.badge && (
                    <Badge
                      variant={plan.badgeVariant || 'default'}
                      className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap"
                    >
                      {plan.badge}
                    </Badge>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="mb-2">
                      <span className="text-4xl font-bold">₹{monthlyPrice}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    {billingCycle === 'annual' && price > 0 && (
                      <p className="text-sm text-muted-foreground">
                        ₹{price} billed annually
                        {savingsPercent > 0 && ` (save ${savingsPercent}%)`}
                      </p>
                    )}
                  </div>

                  <Separator className="mb-6" />

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-success shrink-0 mt-0.5" weight="bold" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => onSelectPlan(plan.id, billingCycle)}
                    disabled={isCurrentPlan}
                    variant={plan.highlighted ? 'default' : 'outline'}
                    className="w-full"
                    size="lg"
                  >
                    {isCurrentPlan ? 'Current Plan' : plan.ctaText}
                  </Button>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <FeatureComparison />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              <Check className="w-4 h-4 mr-2" weight="bold" />
              30-Day Money-Back Guarantee
            </Badge>
            <p className="text-muted-foreground mt-2">
              Try any premium plan risk-free. Not satisfied? Get a full refund within 30 days.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <PricingFAQ />
        </motion.div>
      </div>
    </div>
  )
}
