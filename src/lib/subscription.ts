export type PlanType = 'free' | 'student' | 'professional' | 'enterprise'
export type BillingCycle = 'monthly' | 'annual'
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded'
export type SubscriptionStatus = 'active' | 'canceled' | 'expired' | 'pending'

export interface Plan {
  id: PlanType
  name: string
  badge?: string
  badgeVariant?: 'default' | 'secondary' | 'outline'
  highlighted?: boolean
  monthlyPrice: number
  annualPrice: number
  features: string[]
  limits: {
    contentAccess: string
    aiTextQueries: string
    voiceConversations: string
    circles: string
  }
  ctaText: string
}

export interface Subscription {
  id: string
  userId: string
  planId: PlanType
  status: SubscriptionStatus
  billingCycle: BillingCycle
  startDate: string
  endDate: string
  autoRenew: boolean
  canceledAt?: string
  cancelReason?: string
}

export interface Payment {
  id: string
  subscriptionId: string
  userId: string
  amount: number
  status: PaymentStatus
  paymentMethod: string
  razorpayOrderId: string
  razorpayPaymentId?: string
  date: string
  invoiceUrl?: string
}

export interface UsageStats {
  aiTextQueries: number
  voiceConversations: number
  contentViewed: number
  circlesJoined: number
}

export interface Coupon {
  code: string
  discountPercent: number
  expiryDate: string
  usageLimit: number
  usageCount: number
  active: boolean
}

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    badge: 'Always Free',
    badgeVariant: 'outline',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      '40% content access',
      '2 AI text queries/month',
      '0 voice conversations/month',
      'Join public circles',
      'Basic search & filters'
    ],
    limits: {
      contentAccess: '40%',
      aiTextQueries: '2/month',
      voiceConversations: '0/month',
      circles: 'Public only'
    },
    ctaText: 'Get Started'
  },
  {
    id: 'student',
    name: 'Student Premium',
    badge: 'Most Popular',
    badgeVariant: 'default',
    highlighted: true,
    monthlyPrice: 333,
    annualPrice: 3999,
    features: [
      '100% content access',
      '10 AI queries/month',
      '2 voice conversations/month',
      'Verified + premium circles',
      'Priority support',
      'Download resources',
      'Advanced search & filters'
    ],
    limits: {
      contentAccess: '100%',
      aiTextQueries: '10/month',
      voiceConversations: '2/month',
      circles: 'All circles'
    },
    ctaText: 'Upgrade Now'
  },
  {
    id: 'professional',
    name: 'Professional Premium',
    monthlyPrice: 667,
    annualPrice: 7999,
    features: [
      'All Student Premium features',
      'AI career roadmaps',
      'Mentorship matching',
      'Job board referrals',
      'Resume review',
      'Unlimited AI queries',
      '10 voice conversations/month'
    ],
    limits: {
      contentAccess: '100%',
      aiTextQueries: 'Unlimited',
      voiceConversations: '10/month',
      circles: 'All circles'
    },
    ctaText: 'Upgrade Now'
  },
  {
    id: 'enterprise',
    name: 'Enterprise Premium',
    monthlyPrice: 2083,
    annualPrice: 24999,
    features: [
      'All Professional features',
      '5 team accounts',
      'Business AI consultant',
      'Premium entrepreneur circles',
      'Marketplace boost',
      'Unlimited voice conversations',
      'Dedicated account manager'
    ],
    limits: {
      contentAccess: '100%',
      aiTextQueries: 'Unlimited',
      voiceConversations: 'Unlimited',
      circles: 'All circles + exclusive'
    },
    ctaText: 'Upgrade Now'
  }
]

export const getMonthlyPrice = (planId: PlanType, cycle: BillingCycle): number => {
  const plan = plans.find(p => p.id === planId)
  if (!plan) return 0
  return cycle === 'monthly' ? plan.monthlyPrice : Math.round(plan.annualPrice / 12)
}

export const getAnnualSavings = (planId: PlanType): number => {
  const plan = plans.find(p => p.id === planId)
  if (!plan) return 0
  const monthlyTotal = plan.monthlyPrice * 12
  return monthlyTotal - plan.annualPrice
}

export const getAnnualSavingsPercent = (planId: PlanType): number => {
  const plan = plans.find(p => p.id === planId)
  if (!plan || plan.monthlyPrice === 0) return 0
  const savings = getAnnualSavings(planId)
  const monthlyTotal = plan.monthlyPrice * 12
  return Math.round((savings / monthlyTotal) * 100)
}

export const calculateTotal = (
  planId: PlanType,
  cycle: BillingCycle,
  coupon?: Coupon
): { subtotal: number; discount: number; gst: number; total: number } => {
  const plan = plans.find(p => p.id === planId)
  if (!plan) return { subtotal: 0, discount: 0, gst: 0, total: 0 }

  const subtotal = cycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice
  const discount = coupon ? Math.round(subtotal * (coupon.discountPercent / 100)) : 0
  const afterDiscount = subtotal - discount
  const gst = Math.round(afterDiscount * 0.18)
  const total = afterDiscount + gst

  return { subtotal, discount, gst, total }
}
