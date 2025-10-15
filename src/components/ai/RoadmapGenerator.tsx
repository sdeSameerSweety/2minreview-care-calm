import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Path, ArrowRight } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useAIAssistant } from '@/lib/ai-assistant'

interface RoadmapGeneratorProps {
  open: boolean
  onClose: () => void
  onRoadmapCreated: (roadmapId: string) => void
}

export function RoadmapGenerator({ open, onClose, onRoadmapCreated }: RoadmapGeneratorProps) {
  const { generateRoadmap, textQueriesRemaining } = useAIAssistant()
  
  const [currentState, setCurrentState] = useState('')
  const [targetRole, setTargetRole] = useState('')
  const [timeAvailable, setTimeAvailable] = useState([10])
  const [learningStyles, setLearningStyles] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const handleSubmit = async () => {
    if (!currentState.trim() || !targetRole.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    if (learningStyles.length === 0) {
      toast.error('Please select at least one learning style')
      return
    }

    if (textQueriesRemaining <= 0) {
      toast.error('You have reached your query limit for this month')
      return
    }

    setIsGenerating(true)

    try {
      const roadmap = await generateRoadmap({
        currentState,
        targetRole,
        timeAvailable: timeAvailable[0],
        learningStyles
      })

      toast.success('Roadmap generated successfully!')
      onRoadmapCreated(roadmap.id)
      onClose()
      
      setCurrentState('')
      setTargetRole('')
      setTimeAvailable([10])
      setLearningStyles([])
    } catch (error) {
      if (error instanceof Error && error.message === 'TEXT_LIMIT_REACHED') {
        toast.error('You have reached your query limit for this month')
      } else {
        toast.error('Failed to generate roadmap. Please try again.')
      }
    } finally {
      setIsGenerating(false)
    }
  }

  const toggleLearningStyle = (style: string) => {
    setLearningStyles(prev =>
      prev.includes(style)
        ? prev.filter(s => s !== style)
        : [...prev, style]
    )
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Path size={24} weight="duotone" className="text-primary" />
            </div>
            <div>
              <DialogTitle>Create Your Career Roadmap</DialogTitle>
              <DialogDescription>
                Get a personalized step-by-step plan to achieve your career goals
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <Label htmlFor="current-state">
              Current State <span className="text-destructive">*</span>
            </Label>
            <Select value={currentState} onValueChange={setCurrentState}>
              <SelectTrigger id="current-state">
                <SelectValue placeholder="Select your current state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student-12th">12th Grade Student</SelectItem>
                <SelectItem value="student-undergraduate">Undergraduate Student</SelectItem>
                <SelectItem value="student-postgraduate">Postgraduate Student</SelectItem>
                <SelectItem value="professional-fresher">Fresh Graduate</SelectItem>
                <SelectItem value="professional-experienced">Experienced Professional (1-3 years)</SelectItem>
                <SelectItem value="professional-senior">Senior Professional (3+ years)</SelectItem>
                <SelectItem value="entrepreneur-aspiring">Aspiring Entrepreneur</SelectItem>
                <SelectItem value="entrepreneur-running">Running a Business</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="target-role">
              Target Role / Goal <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="target-role"
              placeholder="e.g., Machine Learning Engineer at top tech company, Start my own SaaS business, IIT professor, etc."
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time-available">
              Time Available per Week: <strong>{timeAvailable[0]} hours</strong>
            </Label>
            <Slider
              id="time-available"
              min={5}
              max={40}
              step={5}
              value={timeAvailable}
              onValueChange={setTimeAvailable}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>5 hours</span>
              <span>40 hours</span>
            </div>
          </div>

          <div className="space-y-3">
            <Label>
              Learning Style <span className="text-destructive">*</span>
            </Label>
            <div className="space-y-2">
              {[
                { id: 'visual', label: 'Visual (Videos, Diagrams, Infographics)' },
                { id: 'hands-on', label: 'Hands-on (Projects, Practice, Building)' },
                { id: 'reading', label: 'Reading (Books, Articles, Documentation)' },
                { id: 'interactive', label: 'Interactive (Workshops, Bootcamps, Mentorship)' }
              ].map(style => (
                <div key={style.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={style.id}
                    checked={learningStyles.includes(style.id)}
                    onCheckedChange={() => toggleLearningStyle(style.id)}
                  />
                  <label
                    htmlFor={style.id}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {style.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isGenerating}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 gap-2"
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>Generating...</>
              ) : (
                <>
                  Generate Roadmap
                  <ArrowRight size={16} />
                </>
              )}
            </Button>
          </div>

          {textQueriesRemaining <= 5 && textQueriesRemaining > 0 && (
            <p className="text-xs text-muted-foreground text-center">
              You have {textQueriesRemaining} queries remaining this month
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
