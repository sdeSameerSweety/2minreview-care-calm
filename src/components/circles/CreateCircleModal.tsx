import { useState } from 'react'
import { X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { CircleType } from '@/lib/circles'
import { toast } from 'sonner'

interface CreateCircleModalProps {
  onClose: () => void
}

const availableTopics = [
  'JEE', 'NEET', 'IIT', 'Engineering', 'MBA', 'Medical',
  'Machine Learning', 'AI', 'Data Science', 'Python', 'Java',
  'Startups', 'Entrepreneurship', 'Funding', 'Business',
  'Placements', 'Interviews', 'Resume', 'Career',
  'Design', 'Marketing', 'Finance', 'Product Management'
]

export function CreateCircleModal({ onClose }: CreateCircleModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<CircleType>('public')
  const [icon, setIcon] = useState('👥')
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [rules, setRules] = useState('')

  const toggleTopic = (topic: string) => {
    setSelectedTopics(prev =>
      prev.includes(topic)
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !description || selectedTopics.length === 0) {
      toast.error('Please fill in all required fields')
      return
    }

    toast.success('Circle created! Pending approval from platform moderators.')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Create New Circle</h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="circle-name">Circle Name *</Label>
            <Input
              id="circle-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., IIT Aspirants 2025"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="circle-icon">Circle Icon</Label>
            <div className="flex gap-2 items-center">
              <div className="text-4xl">{icon}</div>
              <Input
                id="circle-icon"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="Enter emoji"
                className="w-32"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="circle-description">Description *</Label>
            <Textarea
              id="circle-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what your circle is about..."
              className="min-h-[100px]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="circle-type">Circle Type *</Label>
            <Select value={type} onValueChange={(v) => setType(v as CircleType)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">
                  Public - Anyone can join
                </SelectItem>
                <SelectItem value="verified">
                  Verified - Requires verification to join
                </SelectItem>
                <SelectItem value="premium">
                  Premium - Only for premium members
                </SelectItem>
                <SelectItem value="private">
                  Private - Invite-only
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Topics & Tags * (Select at least one)</Label>
            <div className="flex flex-wrap gap-2">
              {availableTopics.map(topic => (
                <Badge
                  key={topic}
                  variant={selectedTopics.includes(topic) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleTopic(topic)}
                >
                  {topic}
                </Badge>
              ))}
            </div>
            {selectedTopics.length > 0 && (
              <p className="text-sm text-muted-foreground">
                Selected: {selectedTopics.join(', ')}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="circle-rules">Rules & Guidelines (Optional)</Label>
            <Textarea
              id="circle-rules"
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              placeholder="Define the rules for your circle..."
              className="min-h-[100px]"
            />
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Approval Process</h4>
            <p className="text-sm text-muted-foreground">
              Your circle will be reviewed by our platform moderators before going live. 
              This typically takes 24-48 hours. We'll notify you once it's approved.
            </p>
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Create Circle
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
