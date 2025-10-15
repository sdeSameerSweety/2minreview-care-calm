import { useState } from 'react'
import { PricingPage } from './PricingPage'
import { CheckoutFlow } from './CheckoutFlow'
import { PaymentSuccess } from './PaymentSuccess'
import { SubscriptionManagement } from './SubscriptionManagement'
import { AdminDashboard } from './AdminDashboard'
import type { PlanType, BillingCycle } from '@/lib/subscription'
import { useKV } from '@github/spark/hooks'

type View = 'pricing' | 'checkout' | 'success' | 'manage' | 'admin'

interface PricingContainerProps {
  initialView?: View
  isAdmin?: boolean
  onBack?: () => void
}

export function PricingContainer({ initialView = 'pricing', isAdmin = false, onBack }: PricingContainerProps) {
  const [view, setView] = useState<View>(initialView)
  const [selectedPlan, setSelectedPlan] = useState<PlanType | null>(null)
  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>('annual')
  const [orderId, setOrderId] = useState('')
  const [totalAmount, setTotalAmount] = useState(0)
  const [currentPlan] = useKV<PlanType>('user-plan', 'free')

  const handleSelectPlan = (planId: PlanType, cycle: BillingCycle) => {
    if (planId === 'free') {
      return
    }
    setSelectedPlan(planId)
    setSelectedCycle(cycle)
    setView('checkout')
  }

  const handlePaymentSuccess = (orderId: string) => {
    setOrderId(orderId)
    setView('success')
  }

  const handleContinue = () => {
    if (onBack) {
      onBack()
    } else {
      setView('manage')
    }
  }

  if (isAdmin) {
    return <AdminDashboard />
  }

  if (view === 'admin') {
    return <AdminDashboard />
  }

  if (view === 'manage') {
    return (
      <SubscriptionManagement
        onChangePlan={() => setView('pricing')}
      />
    )
  }

  if (view === 'success' && selectedPlan) {
    return (
      <PaymentSuccess
        orderId={orderId}
        planId={selectedPlan}
        amount={totalAmount}
        onContinue={handleContinue}
      />
    )
  }

  if (view === 'checkout' && selectedPlan) {
    return (
      <CheckoutFlow
        planId={selectedPlan}
        billingCycle={selectedCycle}
        onBack={() => setView('pricing')}
        onSuccess={handlePaymentSuccess}
      />
    )
  }

  return (
    <PricingPage
      currentPlan={currentPlan}
      onSelectPlan={handleSelectPlan}
      onBack={onBack}
    />
  )
}
