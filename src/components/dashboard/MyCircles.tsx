import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Users, UserPlus, SignOut, Crown } from '@phosphor-icons/react'

interface Circle {
  id: string
  name: string
  description: string
  members: number
  category: string
  isJoined: boolean
}

export function MyCircles() {
  const circles: Circle[] = [
    {
      id: '1',
      name: 'IIT Aspirants 2024',
      description: 'Community of students preparing for IIT JEE 2024',
      members: 1234,
      category: 'Engineering',
      isJoined: true
    },
    {
      id: '2',
      name: 'Tech Career Switchers',
      description: 'Professionals transitioning into tech careers',
      members: 856,
      category: 'Professional',
      isJoined: true
    },
    {
      id: '3',
      name: 'Startup Founders India',
      description: 'Network of entrepreneurs building startups',
      members: 542,
      category: 'Entrepreneurship',
      isJoined: true
    },
    {
      id: '4',
      name: 'Data Science Learners',
      description: 'Learning and sharing resources for data science',
      members: 2341,
      category: 'Skills',
      isJoined: true
    },
    {
      id: '5',
      name: 'MBA Aspirants',
      description: 'Preparing for CAT, XAT, and other MBA entrance exams',
      members: 987,
      category: 'Business',
      isJoined: true
    },
  ]

  const suggestedCircles: Circle[] = [
    {
      id: '6',
      name: 'AI/ML Engineers',
      description: 'Connect with AI and Machine Learning professionals',
      members: 3456,
      category: 'Tech',
      isJoined: false
    },
    {
      id: '7',
      name: 'Product Managers',
      description: 'Product management best practices and career growth',
      members: 1876,
      category: 'Professional',
      isJoined: false
    },
  ]

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Circles</h1>
          <p className="text-muted-foreground">
            Connect with like-minded individuals
          </p>
        </div>
        <Button className="gap-2">
          <UserPlus size={20} />
          Discover Circles
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Circles Joined</CardDescription>
            <CardTitle className="text-3xl">5</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Members</CardDescription>
            <CardTitle className="text-3xl">5.9K</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Active Discussions</CardDescription>
            <CardTitle className="text-3xl">23</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Circles</CardTitle>
          <CardDescription>Communities you've joined</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {circles.map((circle) => (
            <div
              key={circle.id}
              className="flex gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                  {circle.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold mb-1">{circle.name}</h3>
                    <p className="text-sm text-muted-foreground">{circle.description}</p>
                  </div>
                  <Badge variant="secondary">{circle.category}</Badge>
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users size={16} />
                    <span>{circle.members.toLocaleString()} members</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">View</Button>
                  <Button size="sm" variant="ghost" className="gap-1">
                    <SignOut size={16} />
                    Leave
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Suggested Circles</CardTitle>
          <CardDescription>Based on your interests</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {suggestedCircles.map((circle) => (
            <div
              key={circle.id}
              className="flex gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-secondary/10 text-secondary font-bold text-lg">
                  {circle.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold mb-1 flex items-center gap-2">
                      {circle.name}
                      {circle.members > 2000 && (
                        <Crown size={16} weight="fill" className="text-secondary" />
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground">{circle.description}</p>
                  </div>
                  <Badge variant="outline">{circle.category}</Badge>
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users size={16} />
                    <span>{circle.members.toLocaleString()} members</span>
                  </div>
                </div>
                <Button size="sm" className="gap-1">
                  <UserPlus size={16} />
                  Join Circle
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
