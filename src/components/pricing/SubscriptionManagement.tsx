import { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, CalendarBlank, ArrowsClockwise, X, DownloadSimple } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import { plans, type PlanType, type UsageStats, type Payment } from '@/lib/subscription'
import { useKV } from '@github/spark/hooks'

interface SubscriptionManagementProps {
  onChangePlan: () => void
}

export function SubscriptionManagement({ onChangePlan }: SubscriptionManagementProps) {
  const [currentPlan] = useKV<PlanType>('user-plan', 'student')
  const [usageStats] = useKV<UsageStats>('usage-stats', {
    aiTextQueries: 3,
    voiceConversations: 1,
    contentViewed: 45,
    circlesJoined: 5
  })
  const [payments] = useKV<Payment[]>('payment-history', [
    {
      id: 'PAY-001',
      subscriptionId: 'SUB-001',
      userId: 'user-1',
      amount: 4717,
      status: 'completed',
      paymentMethod: 'UPI',
      razorpayOrderId: 'order_001',
      razorpayPaymentId: 'pay_001',
      date: '2024-01-15',
      invoiceUrl: '#'
    },
    {
      id: 'PAY-002',
      subscriptionId: 'SUB-001',
      userId: 'user-1',
      amount: 4717,
      status: 'completed',
      paymentMethod: 'Card',
      razorpayOrderId: 'order_002',
      razorpayPaymentId: 'pay_002',
      date: '2023-12-15',
      invoiceUrl: '#'
    }
  ])

  const [cancelDialogOpen, setCancelDialogOpen] = useState(false)
  const [cancelReason, setCancelReason] = useState('')
  const [cancelFeedback, setCancelFeedback] = useState('')

  const plan = plans.find(p => p.id === currentPlan)
  const renewalDate = new Date()
  renewalDate.setMonth(renewalDate.getMonth() + 1)

  const aiQueryUsagePercent = currentPlan === 'student' ? ((usageStats?.aiTextQueries || 0) / 10) * 100 : 0
  const voiceUsagePercent = currentPlan === 'student' ? ((usageStats?.voiceConversations || 0) / 2) * 100 : 0

  const handleCancelSubscription = () => {
    if (!cancelReason) {
      toast.error('Please select a reason for cancellation')
      return
    }

    toast.success('Subscription will be canceled at the end of billing period')
    setCancelDialogOpen(false)
    setCancelReason('')
    setCancelFeedback('')
  }

  return (
    <div className="container max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Subscription</h1>
        <p className="text-muted-foreground">Manage your plan, billing, and usage</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <Card className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">{plan?.name}</h2>
                <p className="text-3xl font-bold text-primary mb-1">
                  ₹{Math.round((plan?.annualPrice || 0) / 12)}
                  <span className="text-lg text-muted-foreground font-normal">/month</span>
                </p>
                <p className="text-sm text-muted-foreground">Billed annually</p>
              </div>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Active
              </Badge>
            </div>

            <Separator className="mb-6" />

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Renewal Date</span>
                <span className="font-medium">{renewalDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Auto-Renewal</span>
                <span className="font-medium">Enabled</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={onChangePlan} variant="default" className="gap-2">
                <ArrowsClockwise className="w-4 h-4" />
                Change Plan
              </Button>
              <Button
                onClick={() => setCancelDialogOpen(true)}
                variant="outline"
                className="gap-2"
              >
                <X className="w-4 h-4" />
                Cancel Subscription
              </Button>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2">
                <CreditCard className="w-4 h-4" />
                Update Payment Method
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                <CalendarBlank className="w-4 h-4" />
                View Billing History
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-6">Usage This Month</h2>

          <div className="space-y-6">
            {currentPlan === 'student' && (
              <>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>AI Text Queries</Label>
                    <span className="text-sm text-muted-foreground">
                      {usageStats?.aiTextQueries || 0} / 10
                    </span>
                  </div>
                  <Progress value={aiQueryUsagePercent} className="h-2" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Label>Voice Conversations</Label>
                    <span className="text-sm text-muted-foreground">
                      {usageStats?.voiceConversations || 0} / 2
                    </span>
                  </div>
                  <Progress value={voiceUsagePercent} className="h-2" />
                </div>
              </>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground">Content Viewed</Label>
                <p className="text-2xl font-bold mt-1">{usageStats?.contentViewed || 0}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Circles Joined</Label>
                <p className="text-2xl font-bold mt-1">{usageStats?.circlesJoined || 0}</p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-6">Billing History</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 font-semibold">Date</th>
                  <th className="text-left py-3 px-2 font-semibold">Plan</th>
                  <th className="text-left py-3 px-2 font-semibold">Amount</th>
                  <th className="text-left py-3 px-2 font-semibold">Status</th>
                  <th className="text-left py-3 px-2 font-semibold">Invoice</th>
                </tr>
              </thead>
              <tbody>
                {(payments || []).map((payment) => (
                  <tr key={payment.id} className="border-b last:border-0">
                    <td className="py-3 px-2">
                      {new Date(payment.date).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 px-2">{plan?.name}</td>
                    <td className="py-3 px-2 font-medium">₹{payment.amount}</td>
                    <td className="py-3 px-2">
                      <Badge
                        variant={payment.status === 'completed' ? 'secondary' : 'outline'}
                        className="capitalize"
                      >
                        {payment.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-2">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <DownloadSimple className="w-4 h-4" />
                        Download
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel Subscription</DialogTitle>
            <DialogDescription>
              We're sorry to see you go. Your access will continue until the end of your billing period.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="cancel-reason">Why are you canceling?</Label>
              <Select value={cancelReason} onValueChange={setCancelReason}>
                <SelectTrigger id="cancel-reason" className="mt-2">
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="too-expensive">Too expensive</SelectItem>
                  <SelectItem value="not-using">Not using enough</SelectItem>
                  <SelectItem value="missing-features">Missing features</SelectItem>
                  <SelectItem value="found-alternative">Found an alternative</SelectItem>
                  <SelectItem value="technical-issues">Technical issues</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="cancel-feedback">Additional feedback (optional)</Label>
              <Textarea
                id="cancel-feedback"
                placeholder="Tell us more about your decision..."
                value={cancelFeedback}
                onChange={(e) => setCancelFeedback(e.target.value)}
                className="mt-2"
                rows={4}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCancelDialogOpen(false)}>
              Keep Subscription
            </Button>
            <Button variant="destructive" onClick={handleCancelSubscription}>
              Cancel Subscription
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
