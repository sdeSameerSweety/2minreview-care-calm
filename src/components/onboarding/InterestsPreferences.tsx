import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { UserPreferences } from '@/lib/auth'
import { cn } from '@/lib/utils'
import { VideoCamera, Article, Headphones } from '@phosphor-icons/react'

interface InterestsPreferencesProps {
  onComplete: (preferences: UserPreferences) => void
  onSkip: () => void
}

const availableInterests = [
  'Machine Learning',
  'Data Science',
  'Web Development',
  'Mobile Development',
  'Cloud Computing',
  'Cybersecurity',
  'MBA',
  'Startup',
  'Product Management',
  'Digital Marketing',
  'UI/UX Design',
  'DevOps',
  'AI & Automation',
  'Blockchain',
  'Finance',
  'Consulting',
]

const contentTypes = [
  {
    type: 'video' as const,
    icon: VideoCamera,
    title: 'Video',
    description: 'Visual tutorials and courses',
  },
  {
    type: 'text' as const,
    icon: Article,
    title: 'Text',
    description: 'Articles and written guides',
  },
  {
    type: 'audio' as const,
    icon: Headphones,
    title: 'Audio',
    description: 'Podcasts and audio content',
  },
]

export function InterestsPreferences({ onComplete, onSkip }: InterestsPreferencesProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [preferredContent, setPreferredContent] = useState<'video' | 'text' | 'audio'>('video')
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest))
    } else {
      setSelectedInterests([...selectedInterests, interest])
      if (errors.interests) {
        setErrors({ ...errors, interests: '' })
      }
    }
  }

  const handleSubmit = () => {
    if (selectedInterests.length === 0) {
      setErrors({ interests: 'Please select at least one interest' })
      return
    }

    onComplete({
      interests: selectedInterests,
      preferredContent,
      emailNotifications,
    })
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Interests & Preferences</h2>
        <p className="text-muted-foreground">
          Help us personalize your experience
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="space-y-3">
          <Label>Topics of Interest *</Label>
          <div className="flex flex-wrap gap-2">
            {availableInterests.map((interest, index) => (
              <motion.div
                key={interest}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
              >
                <Badge
                  variant={selectedInterests.includes(interest) ? 'default' : 'outline'}
                  className={cn(
                    'cursor-pointer transition-all hover:scale-105',
                    selectedInterests.includes(interest) && 'bg-primary text-primary-foreground'
                  )}
                  onClick={() => toggleInterest(interest)}
                >
                  {interest}
                </Badge>
              </motion.div>
            ))}
          </div>
          {errors.interests && (
            <p className="text-sm text-destructive">{errors.interests}</p>
          )}
        </div>

        <div className="space-y-3">
          <Label>Preferred Content Format</Label>
          <div className="grid gap-3 md:grid-cols-3">
            {contentTypes.map(({ type, icon: Icon, title, description }) => (
              <div
                key={type}
                onClick={() => setPreferredContent(type)}
                className={cn(
                  'p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md',
                  preferredContent === type
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                )}
              >
                <div className="flex flex-col items-center text-center gap-2">
                  <Icon
                    size={32}
                    weight="duotone"
                    className={preferredContent === type ? 'text-primary' : 'text-muted-foreground'}
                  />
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-xs text-muted-foreground">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label>Notifications</Label>
          <div className="flex items-center gap-2 p-4 rounded-lg border">
            <Checkbox
              id="email-notifications"
              checked={emailNotifications}
              onCheckedChange={(checked) => setEmailNotifications(checked as boolean)}
            />
            <div className="flex-1">
              <label htmlFor="email-notifications" className="text-sm font-medium cursor-pointer">
                Email Notifications
              </label>
              <p className="text-xs text-muted-foreground">
                Receive updates about new reviews, courses, and community posts
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onSkip} className="flex-1">
            Skip
          </Button>
          <Button onClick={handleSubmit} className="flex-1">
            Continue
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
