import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Tag, CreditCard, Bank, DeviceMobile, Wallet } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { plans, calculateTotal, type PlanType, type BillingCycle, type Coupon } from '@/lib/subscription'
import { cn } from '@/lib/utils'

interface CheckoutFlowProps {
  planId: PlanType
  billingCycle: BillingCycle
  onBack: () => void
  onSuccess: (orderId: string) => void
}

export function CheckoutFlow({ planId, billingCycle, onBack, onSuccess }: CheckoutFlowProps) {
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | undefined>()
  const [isProcessing, setIsProcessing] = useState(false)

  const plan = plans.find(p => p.id === planId)
  const pricing = calculateTotal(planId, billingCycle, appliedCoupon)

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return

    const mockCoupon: Coupon = {
      code: couponCode,
      discountPercent: 10,
      expiryDate: '2025-12-31',
      usageLimit: 100,
      usageCount: 0,
      active: true
    }

    setAppliedCoupon(mockCoupon)
    toast.success(`Coupon "${couponCode}" applied! ${mockCoupon.discountPercent}% off`)
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(undefined)
    setCouponCode('')
    toast.info('Coupon removed')
  }

  const handlePayment = () => {
    setIsProcessing(true)

    const options = {
      key: 'rzp_test_xxxxxx',
      amount: pricing.total * 100,
      currency: 'INR',
      name: '2minreview',
      description: `${plan?.name} - ${billingCycle === 'annual' ? 'Annual' : 'Monthly'} Subscription`,
      image: '/logo.png',
      handler: function (response: any) {
        const orderId = `ORD-${Date.now()}`
        onSuccess(orderId)
      },
      prefill: {
        name: 'User Name',
        email: 'user@example.com',
        contact: '9999999999'
      },
      theme: {
        color: '#1e40af'
      },
      modal: {
        ondismiss: function() {
          setIsProcessing(false)
          toast.error('Payment cancelled')
        }
      }
    }

    if (typeof window !== 'undefined' && (window as any).Razorpay) {
      const razorpay = new (window as any).Razorpay(options)
      razorpay.open()
    } else {
      setTimeout(() => {
        const orderId = `ORD-${Date.now()}`
        onSuccess(orderId)
      }, 1500)
    }
  }

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  if (!plan) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <Button variant="ghost" onClick={onBack} className="gap-2 mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Plans
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-6">Payment Details</h2>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91 9999999999" className="mt-2" />
                  </div>

                  <Separator />

                  <div>
                    <Label>Payment Method</Label>
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <Button variant="outline" className="justify-start gap-3 h-auto py-4">
                        <CreditCard className="w-5 h-5" />
                        <span>Card</span>
                      </Button>
                      <Button variant="outline" className="justify-start gap-3 h-auto py-4">
                        <DeviceMobile className="w-5 h-5" />
                        <span>UPI</span>
                      </Button>
                      <Button variant="outline" className="justify-start gap-3 h-auto py-4">
                        <Bank className="w-5 h-5" />
                        <span>Net Banking</span>
                      </Button>
                      <Button variant="outline" className="justify-start gap-3 h-auto py-4">
                        <Wallet className="w-5 h-5" />
                        <span>Wallets</span>
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      All payment methods available via Razorpay secure checkout
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="address">Billing Address</Label>
                    <Input id="address" placeholder="Street Address" className="mt-2" />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input id="city" placeholder="Mumbai" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input id="state" placeholder="Maharashtra" className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode</Label>
                      <Input id="pincode" placeholder="400001" className="mt-2" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="gst">GST Number (Optional)</Label>
                    <Input id="gst" placeholder="For GST invoice" className="mt-2" />
                    <p className="text-sm text-muted-foreground mt-1">
                      Required for claiming GST input tax credit
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="sticky top-8"
            >
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Order Summary</h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{plan.name}</span>
                      <Badge>{billingCycle === 'annual' ? 'Annual' : 'Monthly'}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {billingCycle === 'annual' 
                        ? `₹${Math.round(plan.annualPrice / 12)}/month • billed annually`
                        : '₹' + plan.monthlyPrice + '/month'}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <Label htmlFor="coupon">Have a coupon code?</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        id="coupon"
                        placeholder="Enter code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        disabled={!!appliedCoupon}
                      />
                      {appliedCoupon ? (
                        <Button variant="outline" onClick={handleRemoveCoupon}>
                          Remove
                        </Button>
                      ) : (
                        <Button variant="outline" onClick={handleApplyCoupon}>
                          <Tag className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    {appliedCoupon && (
                      <p className="text-sm text-success mt-2">
                        ✓ {appliedCoupon.discountPercent}% discount applied
                      </p>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>₹{pricing.subtotal}</span>
                    </div>
                    {pricing.discount > 0 && (
                      <div className="flex justify-between text-sm text-success">
                        <span>Discount</span>
                        <span>-₹{pricing.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span>GST (18%)</span>
                      <span>₹{pricing.gst}</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>₹{pricing.total}</span>
                  </div>

                  <Button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full"
                    size="lg"
                  >
                    {isProcessing ? 'Processing...' : 'Complete Payment'}
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <span>🔒</span>
                    <span>Secure payment powered by Razorpay</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
