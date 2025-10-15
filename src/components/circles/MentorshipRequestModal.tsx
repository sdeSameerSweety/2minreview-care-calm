import { useState } from 'react'
import { X, CalendarDots } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { MentorProfile } from '@/lib/circles'
import { toast } from 'sonner'

interface MentorshipRequestModalProps {
  mentor: MentorProfile
  onClose: () => void
}

export function MentorshipRequestModal({ mentor, onClose }: MentorshipRequestModalProps) {
  const [goals, setGoals] = useState('')
  const [why, setWhy] = useState('')
  const [availability, setAvailability] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!goals || !why || !availability) {
      toast.error('Please fill in all fields')
      return
    }

    toast.success(`Mentorship request sent to ${mentor.name}! They will review and respond soon.`)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Request Mentorship</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b">
            <Avatar className="w-16 h-16">
              <AvatarImage src={mentor.avatar} />
              <AvatarFallback>{mentor.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg">{mentor.name}</h3>
              <p className="text-sm text-muted-foreground">{mentor.role} at {mentor.company}</p>
              <p className="text-sm text-muted-foreground">{mentor.experienceLevel} experience</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="goals">What are your goals? *</Label>
              <Textarea
                id="goals"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="Describe what you want to achieve with mentorship..."
                className="min-h-[100px]"
                required
              />
              <p className="text-sm text-muted-foreground">
                Be specific about what you want to learn or achieve
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="why">Why this mentor? *</Label>
              <Textarea
                id="why"
                value={why}
                onChange={(e) => setWhy(e.target.value)}
                placeholder="Why do you want to work with this specific mentor?"
                className="min-h-[100px]"
                required
              />
              <p className="text-sm text-muted-foreground">
                Show you've researched their background and explain why they're a good fit
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="availability">Your Availability *</Label>
              <Textarea
                id="availability"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                placeholder="When are you available for sessions? (e.g., Weekdays 6-8 PM, Saturdays)"
                className="min-h-[80px]"
                required
              />
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">What happens next?</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Your request will be sent to {mentor.name}</li>
                <li>• They typically respond within 2-3 business days</li>
                <li>• If accepted, you'll receive a calendar invite for your first session</li>
                <li>• Sessions are usually 30-60 minutes</li>
              </ul>
            </div>

            <div className="flex gap-3 justify-end">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                Send Request
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  )
}
