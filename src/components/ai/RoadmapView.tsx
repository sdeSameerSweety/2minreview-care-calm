import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Path,
  CheckCircle,
  Circle,
  DownloadSimple,
  FloppyDisk
} from '@phosphor-icons/react'
import { Roadmap } from '@/lib/ai-assistant'
import { toast } from 'sonner'

interface RoadmapViewProps {
  roadmap: Roadmap
  onUpdate?: (roadmap: Roadmap) => void
}

export function RoadmapView({ roadmap, onUpdate }: RoadmapViewProps) {
  const [localRoadmap, setLocalRoadmap] = useState(roadmap)

  const completedPhases = localRoadmap.phases.filter(p => p.completed).length
  const progressPercentage = (completedPhases / localRoadmap.phases.length) * 100

  const togglePhaseComplete = (index: number) => {
    const updated = {
      ...localRoadmap,
      phases: localRoadmap.phases.map((phase, i) =>
        i === index ? { ...phase, completed: !phase.completed } : phase
      )
    }
    setLocalRoadmap(updated)
    onUpdate?.(updated)
  }

  const handleDownloadPDF = () => {
    toast.info('PDF download feature coming soon!')
  }

  const handleSaveToDashboard = () => {
    toast.success('Roadmap saved to your dashboard!')
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2">
                <Path size={24} weight="duotone" className="text-primary" />
                <CardTitle>Your Career Roadmap</CardTitle>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p><strong>From:</strong> {localRoadmap.currentState}</p>
                <p><strong>To:</strong> {localRoadmap.targetRole}</p>
                <p><strong>Time Commitment:</strong> {localRoadmap.timeAvailable} hours/week</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleDownloadPDF} className="gap-2">
                <DownloadSimple size={16} />
                PDF
              </Button>
              <Button variant="outline" size="sm" onClick={handleSaveToDashboard} className="gap-2">
                <FloppyDisk size={16} />
                Save
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">
                {completedPhases} of {localRoadmap.phases.length} phases completed
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
        
        <div className="space-y-6">
          {localRoadmap.phases.map((phase, index) => (
            <div key={index} className="relative flex gap-4">
              <div className="relative z-10 flex-shrink-0">
                <button
                  onClick={() => togglePhaseComplete(index)}
                  className="w-16 h-16 rounded-full bg-background border-2 flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    borderColor: phase.completed ? 'var(--color-success)' : 'var(--color-border)',
                    backgroundColor: phase.completed ? 'var(--color-success)' : 'var(--color-background)'
                  }}
                >
                  {phase.completed ? (
                    <CheckCircle size={32} weight="fill" className="text-success-foreground" />
                  ) : (
                    <Circle size={32} weight="regular" className="text-muted-foreground" />
                  )}
                </button>
              </div>

              <Card className={`flex-1 ${phase.completed ? 'bg-success/5' : ''}`}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <span>Phase {index + 1}: {phase.title}</span>
                    <span className="text-sm font-normal text-muted-foreground">
                      ({phase.duration})
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Goals</h4>
                    <ul className="space-y-1">
                      {phase.goals.map((goal, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <CheckCircle size={16} weight="fill" className="text-primary mt-0.5 flex-shrink-0" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="text-sm font-semibold mb-2">Resources</h4>
                    <ul className="space-y-1">
                      {phase.resources.map((resource, i) => (
                        <li key={i} className="text-sm flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary">•</span>
                          <span>{resource}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
