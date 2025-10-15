import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Check,
  X,
  Sparkle,
  Crown
} from '@phosphor-icons/react'
import { FREE_TEXT_LIMIT, FREE_VOICE_LIMIT } from '@/lib/ai-assistant'

interface UpgradeModalProps {
  open: boolean
  onClose: () => void
  limitType: 'text' | 'voice'
  renewalDate?: Date
}

export function UpgradeModal({ open, onClose, limitType, renewalDate }: UpgradeModalProps) {
  const features = {
    free: [
      { name: `${FREE_TEXT_LIMIT} text queries/month`, included: true },
      { name: `${FREE_VOICE_LIMIT} voice conversations/month`, included: true },
      { name: 'Basic AI responses', included: true },
      { name: 'Career roadmap generator', included: true },
      { name: 'Standard response time', included: true },
      { name: 'Priority support', included: false },
      { name: 'Advanced analytics', included: false },
      { name: 'Resume review', included: false },
      { name: 'Mock interviews', included: false },
      { name: 'Business consultant', included: false },
    ],
    premium: [
      { name: 'Unlimited text queries', included: true },
      { name: 'Unlimited voice conversations', included: true },
      { name: 'Advanced AI responses', included: true },
      { name: 'Personalized roadmaps', included: true },
      { name: 'Priority response time', included: true },
      { name: 'Priority support', included: true },
      { name: 'Advanced analytics', included: true },
      { name: 'AI resume review', included: true },
      { name: 'Mock interview practice', included: true },
      { name: 'Business consultant', included: true },
    ]
  }

  const formatRenewalDate = (date?: Date) => {
    if (!date) {
      const nextMonth = new Date()
      nextMonth.setMonth(nextMonth.getMonth() + 1)
      nextMonth.setDate(1)
      return nextMonth.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    }
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto">
              <Crown size={32} weight="duotone" className="text-primary" />
            </div>
            <DialogTitle className="text-2xl">
              You've Used All Free {limitType === 'text' ? 'Queries' : 'Voice Conversations'}
            </DialogTitle>
            <DialogDescription>
              Upgrade to Premium for unlimited access and advanced features
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 pt-6">
          <Card className="relative">
            <CardContent className="p-6 space-y-4">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold">Free</h3>
                <div>
                  <div className="text-3xl font-bold">₹0</div>
                  <div className="text-sm text-muted-foreground">per month</div>
                </div>
              </div>
              
              <Separator />

              <ul className="space-y-3">
                {features.free.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    {feature.included ? (
                      <Check size={18} weight="bold" className="text-success flex-shrink-0 mt-0.5" />
                    ) : (
                      <X size={18} weight="bold" className="text-muted-foreground flex-shrink-0 mt-0.5" />
                    )}
                    <span className={!feature.included ? 'text-muted-foreground line-through' : ''}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 text-center text-sm text-muted-foreground">
                Renews on {formatRenewalDate(renewalDate)}
              </div>
            </CardContent>
          </Card>

          <Card className="relative border-primary shadow-lg">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-xs font-bold rounded-full">
              RECOMMENDED
            </div>
            
            <CardContent className="p-6 space-y-4">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-bold flex items-center justify-center gap-2">
                  <Sparkle size={24} weight="duotone" className="text-primary" />
                  Premium
                </h3>
                <div>
                  <div className="text-3xl font-bold">₹299</div>
                  <div className="text-sm text-muted-foreground">per month</div>
                </div>
              </div>
              
              <Separator />

              <ul className="space-y-3">
                {features.premium.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <Check size={18} weight="bold" className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="font-medium">{feature.name}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full mt-4 gap-2" size="lg">
                <Crown size={20} weight="fill" />
                Upgrade Now
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center pt-4">
          <Button variant="ghost" onClick={onClose}>
            Maybe Later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
