import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  PencilSimple, 
  Users, 
  BookOpen, 
  Star,
  TrendUp,
  Crown,
  ChartLine
} from '@phosphor-icons/react'

export function DashboardHome() {
  const { user } = useAuth()
  const [aiQueriesUsed] = useKV<number>('ai_queries_used', 3)
  const [reviewsPosted] = useKV<number>('reviews_posted', 12)
  const [circlesJoined] = useKV<number>('circles_joined', 5)
  const [userTier] = useKV<'free' | 'premium'>('user_tier', 'free')

  const aiQueryLimit = userTier === 'free' ? 50 : 500
  const aiProgress = ((aiQueriesUsed || 0) / aiQueryLimit) * 100

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          {getGreeting()}, {user?.name || 'there'}! 👋
        </h1>
        <p className="text-muted-foreground">
          Welcome back to your career transformation hub
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>AI Queries Used</CardDescription>
            <CardTitle className="text-2xl">
              {aiQueriesUsed || 0}/{aiQueryLimit}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={aiProgress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {aiQueryLimit - (aiQueriesUsed || 0)} queries remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Reviews Posted</CardDescription>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Star size={24} weight="fill" className="text-secondary" />
              {reviewsPosted || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              You've helped {(reviewsPosted || 0) * 15}+ students
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Circles Joined</CardDescription>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Users size={24} weight="fill" className="text-success" />
              {circlesJoined || 0}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Growing with the community
            </p>
          </CardContent>
        </Card>

        <Card className={userTier === 'free' ? 'border-secondary/50 bg-gradient-to-br from-secondary/5 to-accent/5' : ''}>
          <CardHeader className="pb-3">
            <CardDescription>Membership</CardDescription>
            <CardTitle className="text-2xl flex items-center gap-2">
              {userTier === 'premium' ? (
                <>
                  <Crown size={24} weight="fill" className="text-secondary" />
                  Premium
                </>
              ) : (
                <>
                  <Crown size={24} className="text-muted-foreground" />
                  Free Tier
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userTier === 'free' ? (
              <Button size="sm" variant="secondary" className="w-full">
                Upgrade Now
              </Button>
            ) : (
              <p className="text-xs text-muted-foreground">
                All features unlocked
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Jump right into what matters most</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              <Button className="h-auto py-4 justify-start gap-3" variant="outline">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Brain size={24} weight="duotone" className="text-primary" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">Ask AI</div>
                  <div className="text-xs text-muted-foreground">Get instant guidance</div>
                </div>
              </Button>

              <Button className="h-auto py-4 justify-start gap-3" variant="outline">
                <div className="p-2 rounded-lg bg-secondary/10">
                  <PencilSimple size={24} weight="duotone" className="text-secondary" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">Write Review</div>
                  <div className="text-xs text-muted-foreground">Share your experience</div>
                </div>
              </Button>

              <Button className="h-auto py-4 justify-start gap-3" variant="outline">
                <div className="p-2 rounded-lg bg-success/10">
                  <Users size={24} weight="duotone" className="text-success" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">Find Circle</div>
                  <div className="text-xs text-muted-foreground">Connect with peers</div>
                </div>
              </Button>

              <Button className="h-auto py-4 justify-start gap-3" variant="outline">
                <div className="p-2 rounded-lg bg-accent/10">
                  <BookOpen size={24} weight="duotone" className="text-accent" />
                </div>
                <div className="text-left">
                  <div className="font-semibold">Explore Training</div>
                  <div className="text-xs text-muted-foreground">Upskill yourself</div>
                </div>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recommended For You</CardTitle>
                  <CardDescription>Personalized content based on your interests</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">All</Button>
                  <Button variant="ghost" size="sm">Videos</Button>
                  <Button variant="ghost" size="sm">Reviews</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center">
                    <Star size={32} weight="duotone" className="text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">
                      IIT Delhi CSE Review - Placement, Campus Life & More
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Complete guide from a 2023 graduate on placements, coding culture...
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Engineering</Badge>
                      <span className="text-xs text-muted-foreground">12.5K views</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendUp size={20} weight="duotone" />
                Your Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Career Roadmap</span>
                  <span className="text-sm text-muted-foreground">30%</span>
                </div>
                <Progress value={30} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  Next milestone: Complete 5 more reviews
                </p>
              </div>

              <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center gap-2 mb-1">
                  <ChartLine size={16} weight="duotone" className="text-success" />
                  <span className="text-sm font-semibold">Keep it up!</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  You're 30% closer to your goal
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Community gatherings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { date: 'Mar 25', title: 'IIT Aspirants Meetup', time: '6:00 PM' },
                { date: 'Mar 28', title: 'Tech Career Q&A', time: '7:30 PM' },
                { date: 'Apr 02', title: 'Startup Founders Circle', time: '5:00 PM' },
              ].map((event, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="text-center min-w-12">
                    <div className="text-xs font-semibold text-muted-foreground">{event.date.split(' ')[0]}</div>
                    <div className="text-xl font-bold">{event.date.split(' ')[1]}</div>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                  <Button size="sm" variant="ghost">Join</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
