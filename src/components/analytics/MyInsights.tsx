import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendUp, 
  TrendDown,
  Eye,
  Brain,
  Users,
  Star,
  Calendar,
  Target,
  Trophy,
  ChartBar,
  Sparkle,
  ArrowUp
} from '@phosphor-icons/react'

interface MetricCard {
  title: string
  value: number
  change: number
  icon: any
}

interface ActivityDay {
  date: string
  count: number
}

export function MyInsights() {
  const [dateRange, setDateRange] = useState('30')
  const [userGoal] = useKV<any>('user_goal', null)

  const metrics: MetricCard[] = [
    { title: 'Content Viewed', value: 124, change: 12, icon: Eye },
    { title: 'AI Queries', value: 45, change: 8, icon: Brain },
    { title: 'Circles Joined', value: 8, change: 0, icon: Users },
    { title: 'Reviews Posted', value: 12, change: 5, icon: Star },
  ]

  const activityData: ActivityDay[] = Array.from({ length: 90 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (89 - i))
    return {
      date: date.toISOString().split('T')[0],
      count: Math.floor(Math.random() * 20)
    }
  })

  const aiTopics = [
    { topic: 'Career Guidance', percentage: 35, color: 'bg-primary' },
    { topic: 'College Info', percentage: 28, color: 'bg-secondary' },
    { topic: 'Exam Prep', percentage: 20, color: 'bg-success' },
    { topic: 'Skill Development', percentage: 17, color: 'bg-accent' },
  ]

  const milestones = [
    { title: 'First Review Posted', completed: true, date: '2 months ago' },
    { title: '10 AI Queries', completed: true, date: '1 month ago' },
    { title: 'Join 5 Circles', completed: true, date: '3 weeks ago' },
    { title: 'Help 10 People', completed: false, progress: 60 },
    { title: 'Premium Member', completed: false, progress: 0 },
  ]

  const getActivityColor = (count: number) => {
    if (count === 0) return 'bg-muted'
    if (count < 5) return 'bg-success/30'
    if (count < 10) return 'bg-success/60'
    return 'bg-success'
  }

  const getMaxActivity = () => {
    return Math.max(...activityData.map(d => d.count))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Career Journey</h1>
          <p className="text-muted-foreground">Track your progress and insights at a glance</p>
        </div>
        
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="all">All time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          const isPositive = metric.change >= 0
          
          return (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                <Icon size={20} className="text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                {metric.change !== 0 && (
                  <p className="text-xs flex items-center gap-1 mt-1">
                    {isPositive ? (
                      <TrendUp size={14} className="text-success" weight="bold" />
                    ) : (
                      <TrendDown size={14} className="text-destructive" weight="bold" />
                    )}
                    <span className={isPositive ? 'text-success' : 'text-destructive'}>
                      {Math.abs(metric.change)}% vs last period
                    </span>
                  </p>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar size={20} />
            Activity Timeline
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Last 90 days</span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-muted" />
                  <span>No activity</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-success" />
                  <span>High activity</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-13 gap-1">
              {activityData.map((day, index) => (
                <div
                  key={index}
                  className={`w-full aspect-square rounded-sm ${getActivityColor(day.count)} hover:ring-2 ring-primary cursor-pointer transition-all`}
                  title={`${day.date}: ${day.count} actions`}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain size={20} />
              AI Usage Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="topics">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="topics">Topics</TabsTrigger>
                <TabsTrigger value="trend">Trend</TabsTrigger>
              </TabsList>
              
              <TabsContent value="topics" className="space-y-4 mt-4">
                {aiTopics.map((topic) => (
                  <div key={topic.topic} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{topic.topic}</span>
                      <span className="text-muted-foreground">{topic.percentage}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${topic.color} transition-all`}
                        style={{ width: `${topic.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
                
                <div className="pt-4 border-t">
                  <p className="text-sm font-medium mb-2">Most Asked Question</p>
                  <p className="text-sm text-muted-foreground italic">
                    "Should I choose Computer Science or Information Technology for better placement opportunities?"
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="trend" className="mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div>
                      <p className="text-sm text-muted-foreground">This Month</p>
                      <p className="text-2xl font-bold">45 queries</p>
                    </div>
                    <ChartBar size={32} className="text-primary" />
                  </div>
                  
                  <div className="space-y-2">
                    {['Week 4', 'Week 3', 'Week 2', 'Week 1'].map((week, index) => (
                      <div key={week} className="flex items-center gap-3">
                        <span className="text-sm w-16 text-muted-foreground">{week}</span>
                        <div className="flex-1 h-8 bg-muted rounded overflow-hidden">
                          <div 
                            className="h-full bg-primary"
                            style={{ width: `${[85, 70, 60, 45][index]}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-8">{[15, 12, 10, 8][index]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy size={20} />
              Progress & Milestones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userGoal && (
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Target size={20} className="text-primary" />
                    <p className="font-semibold">Your Goal</p>
                  </div>
                  <p className="text-sm mb-3">{userGoal.title}</p>
                  <Progress value={userGoal.progress || 30} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    {userGoal.progress || 30}% complete
                  </p>
                </div>
              )}

              <div className="space-y-3">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      milestone.completed 
                        ? 'bg-success text-white' 
                        : 'bg-muted border-2 border-muted-foreground/20'
                    }`}>
                      {milestone.completed && <span className="text-xs">✓</span>}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${milestone.completed ? 'text-muted-foreground' : ''}`}>
                        {milestone.title}
                      </p>
                      {milestone.completed ? (
                        <p className="text-xs text-muted-foreground">{milestone.date}</p>
                      ) : (
                        <div className="mt-1">
                          <Progress value={milestone.progress} className="h-1" />
                          <p className="text-xs text-muted-foreground mt-1">{milestone.progress}%</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <GoalSettingCard />
    </div>
  )
}

function GoalSettingCard() {
  const [userGoal, setUserGoal] = useKV<any>('user_goal', null)
  const [showForm, setShowForm] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState('')

  const templates = [
    { id: 'placement', title: 'Get placed at ₹10+ LPA', timeline: '6 months' },
    { id: 'transition', title: 'Transition to ML Engineer', timeline: '1 year' },
    { id: 'business', title: 'Start a business', timeline: '2 years' },
    { id: 'custom', title: 'Custom goal', timeline: 'Custom' },
  ]

  const handleSetGoal = () => {
    if (selectedTemplate) {
      const template = templates.find(t => t.id === selectedTemplate)
      setUserGoal({
        id: selectedTemplate,
        title: template?.title,
        timeline: template?.timeline,
        progress: 0,
        createdAt: new Date().toISOString()
      })
      setShowForm(false)
    }
  }

  if (userGoal && !showForm) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Target size={20} />
              Your Career Goal
            </span>
            <Button variant="outline" size="sm" onClick={() => setShowForm(true)}>
              Change Goal
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Sparkle size={24} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{userGoal.title}</h3>
                <p className="text-sm text-muted-foreground">Timeline: {userGoal.timeline}</p>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">{userGoal.progress || 30}%</span>
              </div>
              <Progress value={userGoal.progress || 30} className="h-3" />
            </div>

            <div className="flex items-center gap-2 p-3 rounded-lg bg-success/10 border border-success/20">
              <ArrowUp size={20} className="text-success" weight="bold" />
              <p className="text-sm text-success font-medium">
                You're {userGoal.progress || 30}% closer to your goal!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target size={20} />
          Set Your Career Goal
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Setting a goal helps you stay focused and track your progress on your career journey.
          </p>

          <div className="grid gap-3 md:grid-cols-2">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`p-4 rounded-lg border-2 text-left transition-all hover:border-primary ${
                  selectedTemplate === template.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border'
                }`}
              >
                <h4 className="font-semibold mb-1">{template.title}</h4>
                <p className="text-sm text-muted-foreground">Timeline: {template.timeline}</p>
              </button>
            ))}
          </div>

          <Button 
            onClick={handleSetGoal} 
            disabled={!selectedTemplate}
            className="w-full"
          >
            Set This Goal
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
