import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { 
  GraduationCap, 
  Users, 
  CalendarBlank, 
  Clock,
  Video,
  FileText,
  Upload,
  ChatsCircle,
  Certificate,
  Download,
  Share,
  CheckCircle,
  Play,
  ArrowLeft
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'

interface StudentDashboardProps {
  onBack: () => void
}

const weeklyContent = [
  {
    week: 1,
    title: 'Entrepreneurial Mindset',
    videos: [
      { id: 1, title: 'Introduction to Entrepreneurship', duration: '15:30', completed: true },
      { id: 2, title: 'Growth Mindset', duration: '20:15', completed: true },
      { id: 3, title: 'Opportunity Recognition', duration: '18:45', completed: false }
    ],
    assignments: [
      { id: 1, title: 'Identify 10 Problems Around You', submitted: true, feedback: 'Excellent observation skills!' },
      { id: 2, title: 'Interview 5 Potential Customers', submitted: false, deadline: '2 days left' }
    ]
  },
  {
    week: 2,
    title: 'Market Research',
    videos: [
      { id: 4, title: 'Market Research Fundamentals', duration: '22:10', completed: false },
      { id: 5, title: 'Customer Discovery', duration: '25:30', completed: false }
    ],
    assignments: [
      { id: 3, title: 'Market Size Analysis', submitted: false, deadline: '5 days left' }
    ]
  },
  {
    week: 3,
    title: 'Business Model Canvas',
    videos: [],
    assignments: [],
    locked: true
  }
]

export function StudentDashboard({ onBack }: StudentDashboardProps) {
  const [currentWeek] = useState(1)
  const [certificateEarned, setCertificateEarned] = useState(false)

  const totalWeeks = 10
  const progress = (currentWeek / totalWeeks) * 100

  const handleDownloadCertificate = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Badge variant="secondary">Week {currentWeek} of {totalWeeks}</Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Training Dashboard</h1>
          <p className="text-muted-foreground">Batch 12 - Bangalore • 50 Students • 3 Mentors</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">{Math.round(progress)}%</span>
                  <span className="text-sm text-muted-foreground">Complete</span>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  Week {currentWeek} of {totalWeeks}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Next Session</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CalendarBlank className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Tomorrow, 6:00 PM</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Business Model Canvas Workshop
                </p>
                <Button size="sm" className="w-full mt-2">
                  <Video className="mr-2 h-4 w-4" />
                  Join Zoom
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Cohort Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Members</span>
                  <span className="font-semibold">48/50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Discussions</span>
                  <span className="font-semibold">127 posts</span>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  <ChatsCircle className="mr-2 h-4 w-4" />
                  View Community
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="content" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl">
            <TabsTrigger value="content">
              <Video className="mr-2 h-4 w-4" />
              Content
            </TabsTrigger>
            <TabsTrigger value="assignments">
              <Upload className="mr-2 h-4 w-4" />
              Assignments
            </TabsTrigger>
            <TabsTrigger value="capstone">
              <FileText className="mr-2 h-4 w-4" />
              Capstone
            </TabsTrigger>
            <TabsTrigger value="certificate">
              <Certificate className="mr-2 h-4 w-4" />
              Certificate
            </TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-6">
            {weeklyContent.map((week) => (
              <Card key={week.week} className={week.locked ? 'opacity-60' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Week {week.week}: {week.title}
                        {week.locked && <Badge variant="outline">Locked</Badge>}
                      </CardTitle>
                      <CardDescription>
                        {week.videos.length} videos • {week.assignments.length} assignments
                      </CardDescription>
                    </div>
                    {!week.locked && currentWeek === week.week && (
                      <Badge>Current Week</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!week.locked && (
                    <>
                      {week.videos.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-3 flex items-center gap-2">
                            <Video className="h-4 w-4" />
                            Video Lectures
                          </h4>
                          <div className="space-y-2">
                            {week.videos.map((video) => (
                              <div
                                key={video.id}
                                className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                              >
                                <div className="flex items-center gap-3">
                                  <div className={`p-2 rounded-lg ${video.completed ? 'bg-success/10' : 'bg-primary/10'}`}>
                                    {video.completed ? (
                                      <CheckCircle className="h-5 w-5 text-success" weight="fill" />
                                    ) : (
                                      <Play className="h-5 w-5 text-primary" />
                                    )}
                                  </div>
                                  <div>
                                    <p className="font-medium text-sm">{video.title}</p>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                      <Clock className="h-3 w-3" />
                                      {video.duration}
                                    </div>
                                  </div>
                                </div>
                                <Button size="sm" variant={video.completed ? "outline" : "default"}>
                                  {video.completed ? 'Rewatch' : 'Watch'}
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {week.assignments.length > 0 && (
                        <>
                          <Separator />
                          <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <FileText className="h-4 w-4" />
                              Assignments
                            </h4>
                            <div className="space-y-2">
                              {week.assignments.map((assignment) => (
                                <div
                                  key={assignment.id}
                                  className="p-4 rounded-lg border space-y-3"
                                >
                                  <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                      <p className="font-medium">{assignment.title}</p>
                                      {assignment.submitted ? (
                                        <Badge variant="secondary" className="mt-2">
                                          <CheckCircle className="mr-1 h-3 w-3" />
                                          Submitted
                                        </Badge>
                                      ) : (
                                        <Badge variant="outline" className="mt-2">
                                          {assignment.deadline}
                                        </Badge>
                                      )}
                                    </div>
                                  </div>
                                  {assignment.feedback && (
                                    <div className="p-3 bg-success/10 rounded-lg text-sm">
                                      <p className="font-medium text-success mb-1">Mentor Feedback:</p>
                                      <p className="text-muted-foreground">{assignment.feedback}</p>
                                    </div>
                                  )}
                                  {!assignment.submitted && (
                                    <Button size="sm" className="w-full">
                                      <Upload className="mr-2 h-4 w-4" />
                                      Submit Assignment
                                    </Button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </>
                  )}
                  {week.locked && (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>This week will unlock after completing Week {week.week - 1}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="assignments">
            <Card>
              <CardHeader>
                <CardTitle>All Assignments</CardTitle>
                <CardDescription>Track your submission progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {weeklyContent.flatMap(week => week.assignments).map((assignment, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{assignment.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {assignment.submitted ? 'Submitted' : assignment.deadline}
                        </p>
                      </div>
                      {assignment.submitted ? (
                        <CheckCircle className="h-6 w-6 text-success" weight="fill" />
                      ) : (
                        <Button size="sm">Submit</Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="capstone">
            <Card>
              <CardHeader>
                <CardTitle>Capstone Project</CardTitle>
                <CardDescription>
                  Build your comprehensive business plan and pitch
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-primary">0/5</div>
                    <p className="text-sm text-muted-foreground mt-1">Milestones</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-muted-foreground">Not Started</div>
                    <p className="text-sm text-muted-foreground mt-1">Status</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold text-muted-foreground">Week 9-10</div>
                    <p className="text-sm text-muted-foreground mt-1">Timeline</p>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-6 text-center">
                  <GraduationCap className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Capstone project will be available in Week 9
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="certificate">
            <Card>
              <CardHeader>
                <CardTitle>Program Certificate</CardTitle>
                <CardDescription>
                  Complete all requirements to earn your certificate
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Complete all video lectures</span>
                    <Badge variant="outline">2/30</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Submit all assignments</span>
                    <Badge variant="outline">1/15</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Complete capstone project</span>
                    <Badge variant="outline">0/1</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm">Attend 80% of live sessions</span>
                    <Badge variant="outline">0/20</Badge>
                  </div>
                </div>

                {certificateEarned ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="border-2 border-primary rounded-lg p-8 text-center bg-gradient-to-br from-primary/5 to-secondary/5"
                  >
                    <Certificate className="h-16 w-16 mx-auto mb-4 text-primary" weight="fill" />
                    <h3 className="text-xl font-bold mb-2">Certificate Earned! 🎉</h3>
                    <p className="text-muted-foreground mb-6">
                      Congratulations on completing the program
                    </p>
                    <div className="flex gap-3 justify-center">
                      <Button onClick={handleDownloadCertificate}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button variant="outline">
                        <Share className="mr-2 h-4 w-4" />
                        Share on LinkedIn
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="bg-muted/50 rounded-lg p-8 text-center">
                    <Certificate className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">
                      Keep going! Complete all requirements to earn your certificate.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
