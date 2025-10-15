import { useState } from 'react'
import { ArrowLeft, CalendarCheck, Clock, Star, User } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

interface MentorshipDashboardProps {
  onBack: () => void
}

interface Session {
  id: string
  personName: string
  personAvatar?: string
  scheduledAt: string
  duration: number
  type: 'mentor' | 'mentee'
  status: 'upcoming' | 'completed'
  rating?: number
}

export function MentorshipDashboard({ onBack }: MentorshipDashboardProps) {
  const [activeTab, setActiveTab] = useState<'mentors' | 'mentees'>('mentors')

  const mockSessions: Session[] = [
    {
      id: '1',
      personName: 'Dr. Ananya Singh',
      personAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
      scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 60,
      type: 'mentor',
      status: 'upcoming',
    },
    {
      id: '2',
      personName: 'Sneha Reddy',
      personAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
      scheduledAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      duration: 45,
      type: 'mentor',
      status: 'completed',
      rating: 5,
    },
  ]

  const upcomingSessions = mockSessions.filter(s => s.status === 'upcoming')
  const completedSessions = mockSessions.filter(s => s.status === 'completed')

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="mb-4"
          >
            <ArrowLeft className="mr-2" />
            Back to Find Mentors
          </Button>

          <h1 className="text-4xl font-bold mb-2">My Mentorships</h1>
          <p className="text-muted-foreground text-lg">
            Track your mentorship sessions and progress
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'mentors' | 'mentees')}>
          <TabsList>
            <TabsTrigger value="mentors">My Mentors</TabsTrigger>
            <TabsTrigger value="mentees">My Mentees</TabsTrigger>
          </TabsList>

          <TabsContent value="mentors" className="space-y-6 mt-6">
            {upcomingSessions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Upcoming Sessions</h2>
                <div className="space-y-4">
                  {upcomingSessions.map(session => (
                    <SessionCard key={session.id} session={session} />
                  ))}
                </div>
              </div>
            )}

            {completedSessions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Session History</h2>
                <div className="space-y-4">
                  {completedSessions.map(session => (
                    <SessionCard key={session.id} session={session} />
                  ))}
                </div>
              </div>
            )}

            {mockSessions.length === 0 && (
              <Card>
                <CardContent className="py-12 text-center">
                  <User size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No mentorships yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Request mentorship from experienced professionals to get started
                  </p>
                  <Button onClick={onBack}>Find a Mentor</Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="mentees" className="mt-6">
            <Card>
              <CardContent className="py-12 text-center">
                <User size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No mentees yet</h3>
                <p className="text-muted-foreground">
                  You can become a mentor once you've completed your profile and gained experience
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

interface SessionCardProps {
  session: Session
}

function SessionCard({ session }: SessionCardProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={session.personAvatar} />
              <AvatarFallback>{session.personName[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">{session.personName}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarCheck size={16} />
                <span>{formatDate(session.scheduledAt)}</span>
              </div>
            </div>
          </div>
          <Badge variant={session.status === 'upcoming' ? 'default' : 'secondary'}>
            {session.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Clock size={16} className="text-muted-foreground" />
            <span>{formatTime(session.scheduledAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">Duration:</span>
            <span>{session.duration} minutes</span>
          </div>
          {session.rating && (
            <div className="flex items-center gap-1">
              <Star weight="fill" className="text-amber-500" size={16} />
              <span>{session.rating}/5</span>
            </div>
          )}
        </div>
      </CardContent>
      {session.status === 'upcoming' && (
        <CardFooter className="border-t">
          <div className="flex gap-2 w-full">
            <Button variant="outline" className="flex-1">Reschedule</Button>
            <Button className="flex-1">Join Session</Button>
          </div>
        </CardFooter>
      )}
      {session.status === 'completed' && !session.rating && (
        <CardFooter className="border-t">
          <Button variant="outline" className="w-full">Rate Session</Button>
        </CardFooter>
      )}
    </Card>
  )
}
