import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface TrainingTimelineProps {
  selectedWeek: number | null
  onWeekSelect: (week: number | null) => void
}

const weeks = [
  {
    weeks: '1-2',
    title: 'Mindset & Opportunity',
    description: 'Entrepreneurial thinking, idea validation, market research',
    topics: ['Growth Mindset', 'Problem Identification', 'Market Analysis', 'Customer Discovery']
  },
  {
    weeks: '3-4',
    title: 'Business Fundamentals',
    description: 'Business models, financial planning, legal structure',
    topics: ['Business Model Canvas', 'Revenue Models', 'Financial Projections', 'Legal Entities']
  },
  {
    weeks: '5-6',
    title: 'Execution Skills',
    description: 'Product development, MVP building, go-to-market strategy',
    topics: ['MVP Development', 'Product-Market Fit', 'Go-to-Market', 'Sales Fundamentals']
  },
  {
    weeks: '7-8',
    title: 'Scaling & Operations',
    description: 'Team building, operations management, fundraising',
    topics: ['Team Building', 'Operations', 'Unit Economics', 'Fundraising Basics']
  },
  {
    weeks: '9-10',
    title: 'Capstone Project',
    description: 'Build your business plan and pitch to mentors',
    topics: ['Business Plan', 'Pitch Deck', 'Final Presentation', 'Mentor Feedback']
  }
]

export function TrainingTimeline({ selectedWeek, onWeekSelect }: TrainingTimelineProps) {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border transform -translate-x-1/2" />
        
        <div className="space-y-12">
          {weeks.map((week, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className={`relative ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}
            >
              <div className="hidden md:block absolute left-1/2 top-8 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 ring-4 ring-background" />
              
              <Card 
                className={`cursor-pointer hover:shadow-lg transition-all ${
                  selectedWeek === index ? 'ring-2 ring-primary shadow-lg' : ''
                } ${index % 2 === 0 ? 'md:ml-0 md:mr-auto' : 'md:mr-0 md:ml-auto'}`}
                onClick={() => onWeekSelect(selectedWeek === index ? null : index)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Badge variant="secondary" className="shrink-0 mt-1">
                      Week {week.weeks}
                    </Badge>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{week.title}</h3>
                      <p className="text-muted-foreground mb-4">{week.description}</p>
                      
                      {selectedWeek === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 pt-4 border-t space-y-2"
                        >
                          <p className="font-medium text-sm text-muted-foreground mb-3">Key Topics:</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {week.topics.map((topic, topicIndex) => (
                              <div key={topicIndex} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-success shrink-0" />
                                <span className="text-sm">{topic}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
