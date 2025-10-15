import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { GraduationCap, Briefcase, Lightbulb } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface UserTypeSelectionProps {
  onSelect: (userType: 'student' | 'professional' | 'entrepreneur') => void
}

const userTypes = [
  {
    type: 'student' as const,
    icon: GraduationCap,
    title: 'Student',
    description: 'I am a student looking for education guidance and career opportunities',
  },
  {
    type: 'professional' as const,
    icon: Briefcase,
    title: 'Professional',
    description: 'I am a working professional seeking career growth and development',
  },
  {
    type: 'entrepreneur' as const,
    icon: Lightbulb,
    title: 'Entrepreneur',
    description: 'I am an entrepreneur building or running a business',
  },
]

export function UserTypeSelection({ onSelect }: UserTypeSelectionProps) {
  const [selectedType, setSelectedType] = useState<string | null>(null)

  const handleSelect = (type: 'student' | 'professional' | 'entrepreneur') => {
    setSelectedType(type)
    setTimeout(() => {
      onSelect(type)
    }, 300)
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Choose Your Profile</h2>
        <p className="text-muted-foreground">
          Select the option that best describes you
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        {userTypes.map(({ type, icon: Icon, title, description }, index) => (
          <motion.div
            key={type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className={cn(
                'cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1',
                selectedType === type && 'ring-2 ring-primary shadow-lg scale-[1.02]'
              )}
              onClick={() => handleSelect(type)}
            >
              <CardContent className="p-6 flex items-start gap-4">
                <div className={cn(
                  'p-3 rounded-lg',
                  type === 'student' && 'bg-primary/10 text-primary',
                  type === 'professional' && 'bg-secondary/10 text-secondary',
                  type === 'entrepreneur' && 'bg-success/10 text-success'
                )}>
                  <Icon size={32} weight="duotone" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1">{title}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
