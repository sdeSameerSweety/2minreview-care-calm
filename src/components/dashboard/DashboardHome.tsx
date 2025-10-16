import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Brain, 
  PencilSimple, 
  Users, 
  BookOpen, 
  Star,
  TrendUp,
  Crown,
  ChartLine,
  Sparkle,
  Fire,
  Lock,
  CheckCircle,
  MagnifyingGlass,
  ChatCircle,
  BookBookmark,
  GraduationCap,
  ChartBar,
  Bell,
  ShieldCheck,
  Rocket,
  Lightning,
  Heart,
  Eye,
  ArrowRight
} from '@phosphor-icons/react'

export function DashboardHome() {
  const { user } = useAuth()
  const [aiQueriesUsed] = useKV<number>('ai_queries_used', 3)
  const [voiceConversationsUsed] = useKV<number>('voice_conversations_used', 0)
  const [reviewsPosted] = useKV<number>('reviews_posted', 12)
  const [circlesJoined] = useKV<number>('circles_joined', 5)
  const [contentViewed] = useKV<number>('content_viewed', 156)
  const [userTier] = useKV<'free' | 'premium'>('user_tier', 'free')
  const [, setDashboardView] = useKV<string>('dashboard_view', 'home')

  const aiQueryLimit = userTier === 'free' ? 50 : 500
  const voiceLimit = userTier === 'free' ? 2 : 100
  const aiProgress = ((aiQueriesUsed || 0) / aiQueryLimit) * 100
  const voiceProgress = ((voiceConversationsUsed || 0) / voiceLimit) * 100
  const contentAccessPercent = userTier === 'free' ? 40 : 100

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  const navigateTo = (view: string) => {
    setDashboardView(view)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            {getGreeting()}, {user?.name || 'there'}! 👋
          </h1>
          <p className="text-muted-foreground">
            Your AI-powered career transformation hub • {userTier === 'free' ? 'Free Tier' : 'Premium Member'}
          </p>
        </div>
        {userTier === 'free' && (
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-secondary to-accent hover:opacity-90 transition-opacity"
            onClick={() => navigateTo('subscription')}
          >
            <Crown size={20} weight="fill" className="mr-2" />
            Upgrade to Premium
          </Button>
        )}
      </div>

      {userTier === 'free' && (
        <Alert className="border-secondary/50 bg-gradient-to-r from-secondary/10 to-accent/10">
          <Sparkle size={20} weight="duotone" className="text-secondary" />
          <AlertDescription className="flex items-center justify-between">
            <span className="text-sm">
              <strong>Unlock unlimited AI queries, premium circles, and career roadmaps!</strong> Upgrade to premium for ₹333/month
            </span>
            <Button size="sm" variant="secondary" onClick={() => navigateTo('subscription')}>
              Learn More
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Brain size={16} weight="duotone" />
              AI Text Queries
            </CardDescription>
            <CardTitle className="text-2xl">
              {aiQueriesUsed || 0}<span className="text-muted-foreground text-lg">/{aiQueryLimit}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={aiProgress} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {aiQueryLimit - (aiQueriesUsed || 0)} queries remaining this month
            </p>
            {userTier === 'free' && aiProgress > 80 && (
              <Button size="sm" variant="ghost" className="mt-2 h-7 text-xs" onClick={() => navigateTo('subscription')}>
                Get unlimited <ArrowRight size={12} className="ml-1" />
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <ChatCircle size={16} weight="duotone" />
              Voice Conversations
            </CardDescription>
            <CardTitle className="text-2xl">
              {voiceConversationsUsed || 0}<span className="text-muted-foreground text-lg">/{voiceLimit}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={voiceProgress} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {voiceLimit - (voiceConversationsUsed || 0)} voice sessions remaining
            </p>
            {userTier === 'free' && (
              <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                <Lock size={12} />
                <span>Premium gets 100/month</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Eye size={16} weight="duotone" />
              Content Access
            </CardDescription>
            <CardTitle className="text-2xl flex items-center gap-2">
              {contentAccessPercent}%
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={contentAccessPercent} className="h-2 mb-2" />
            <p className="text-xs text-muted-foreground">
              {contentViewed || 0} items viewed • {userTier === 'free' ? '60% locked' : 'All unlocked'}
            </p>
            {userTier === 'free' && (
              <div className="flex items-center gap-1 mt-2 text-xs text-secondary font-medium">
                <Lock size={12} />
                <span>Premium unlocks 100%</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className={`hover:shadow-lg transition-shadow ${userTier === 'free' ? 'border-secondary/50 bg-gradient-to-br from-secondary/5 to-accent/5' : 'border-success/50 bg-gradient-to-br from-success/5 to-primary/5'}`}>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Crown size={16} weight="duotone" />
              Your Plan
            </CardDescription>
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
              <Button size="sm" variant="secondary" className="w-full" onClick={() => navigateTo('subscription')}>
                <Rocket size={16} className="mr-1" />
                Upgrade Now
              </Button>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-success font-medium flex items-center gap-1">
                  <CheckCircle size={14} weight="fill" />
                  All features unlocked
                </p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => navigateTo('subscription')}>
                  Manage Plan
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightning size={24} weight="duotone" className="text-primary" />
            Quick Actions
          </CardTitle>
          <CardDescription>Jump into your most-used features</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Button 
            className="h-auto py-4 justify-start gap-3" 
            variant="outline"
            onClick={() => navigateTo('ai-assistant')}
          >
            <div className="p-2 rounded-lg bg-primary/10">
              <Brain size={24} weight="duotone" className="text-primary" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Ask AI Assistant</div>
              <div className="text-xs text-muted-foreground">{aiQueryLimit - (aiQueriesUsed || 0)} left</div>
            </div>
          </Button>

          <Button 
            className="h-auto py-4 justify-start gap-3" 
            variant="outline"
            onClick={() => navigateTo('reviews')}
          >
            <div className="p-2 rounded-lg bg-secondary/10">
              <PencilSimple size={24} weight="duotone" className="text-secondary" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Write Review</div>
              <div className="text-xs text-muted-foreground">Share experience</div>
            </div>
          </Button>

          <Button 
            className="h-auto py-4 justify-start gap-3" 
            variant="outline"
            onClick={() => navigateTo('circles')}
          >
            <div className="p-2 rounded-lg bg-success/10">
              <Users size={24} weight="duotone" className="text-success" />
            </div>
            <div className="text-left">
              <div className="font-semibold">My Circles</div>
              <div className="text-xs text-muted-foreground">{circlesJoined || 0} joined</div>
            </div>
          </Button>

          <Button 
            className="h-auto py-4 justify-start gap-3" 
            variant="outline"
            onClick={() => navigateTo('training')}
          >
            <div className="p-2 rounded-lg bg-accent/10">
              <BookOpen size={24} weight="duotone" className="text-accent" />
            </div>
            <div className="text-left">
              <div className="font-semibold">Training Programs</div>
              <div className="text-xs text-muted-foreground">Free courses</div>
            </div>
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Fire size={24} weight="duotone" className="text-secondary" />
                    Your Activity
                  </CardTitle>
                  <CardDescription>Track your engagement and impact</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer" onClick={() => navigateTo('reviews')}>
                  <div className="flex items-center gap-2 mb-2">
                    <Star size={20} weight="fill" className="text-secondary" />
                    <span className="text-2xl font-bold">{reviewsPosted || 0}</span>
                  </div>
                  <p className="text-sm font-medium">Reviews Posted</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Helped ~{(reviewsPosted || 0) * 15} students
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer" onClick={() => navigateTo('circles')}>
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={20} weight="fill" className="text-success" />
                    <span className="text-2xl font-bold">{circlesJoined || 0}</span>
                  </div>
                  <p className="text-sm font-medium">Circles Joined</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Active communities
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer" onClick={() => navigateTo('saved')}>
                  <div className="flex items-center gap-2 mb-2">
                    <BookBookmark size={20} weight="fill" className="text-primary" />
                    <span className="text-2xl font-bold">{Math.floor((contentViewed || 0) * 0.3)}</span>
                  </div>
                  <p className="text-sm font-medium">Saved Items</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    For later reference
                  </p>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm" onClick={() => navigateTo('analytics')}>
                  <ChartBar size={16} className="mr-2" />
                  View Detailed Analytics
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Tabs defaultValue="all" className="w-full">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <CardTitle>Recommended For You</CardTitle>
                    <CardDescription>Personalized based on your interests</CardDescription>
                  </div>
                  <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews</TabsTrigger>
                    <TabsTrigger value="videos">Videos</TabsTrigger>
                  </TabsList>
                </div>
                <TabsContent value="all" className="space-y-4 mt-0">
                  {[
                    { 
                      title: 'IIT Delhi CSE Review - Placements & Campus Life', 
                      desc: 'Complete guide from a 2023 graduate covering placements, coding culture, and more...', 
                      badge: 'Engineering', 
                      views: '12.5K',
                      locked: false
                    },
                    { 
                      title: 'How I Transitioned from Testing to Machine Learning', 
                      desc: 'Step-by-step roadmap with courses, projects, and interview tips that helped me...', 
                      badge: 'Career', 
                      views: '8.2K',
                      locked: false
                    },
                    { 
                      title: 'Top 10 MBA Colleges in India - Detailed Comparison', 
                      desc: 'Rankings, fees, ROI analysis, and placement statistics for best MBA programs...', 
                      badge: 'MBA', 
                      views: '15.7K',
                      locked: userTier === 'free'
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group">
                      <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0 relative">
                        {item.locked ? (
                          <Lock size={24} weight="duotone" className="text-muted-foreground" />
                        ) : (
                          <Star size={32} weight="duotone" className="text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-2">
                          <h4 className="font-semibold mb-1 line-clamp-1 flex-1">
                            {item.title}
                          </h4>
                          {item.locked && (
                            <Badge variant="secondary" className="flex-shrink-0">
                              <Lock size={10} className="mr-1" />
                              Premium
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                          {item.desc}
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <Badge variant="outline">{item.badge}</Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Eye size={12} />
                            {item.views} views
                          </span>
                          {!item.locked && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Heart size={12} weight="fill" className="text-destructive" />
                              {Math.floor(Math.random() * 500) + 100} likes
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </TabsContent>
                <TabsContent value="reviews" className="mt-0">
                  <p className="text-sm text-muted-foreground text-center py-8">Reviews filtered view coming soon...</p>
                </TabsContent>
                <TabsContent value="videos" className="mt-0">
                  <p className="text-sm text-muted-foreground text-center py-8">Video filtered view coming soon...</p>
                </TabsContent>
              </Tabs>
            </CardHeader>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendUp size={20} weight="duotone" className="text-success" />
                Your Progress
              </CardTitle>
              <CardDescription>Keep building momentum</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Career Roadmap</span>
                  <span className="text-sm text-muted-foreground">30%</span>
                </div>
                <Progress value={30} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  Next: Complete 5 more reviews
                </p>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="text-sm font-medium mb-3">Recent Milestones</p>
                {[
                  { label: 'First Review Posted', completed: true },
                  { label: 'Joined 5 Circles', completed: true },
                  { label: 'Used AI Assistant', completed: true },
                  { label: 'Complete Profile', completed: false },
                ].map((milestone, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <CheckCircle 
                      size={16} 
                      weight={milestone.completed ? 'fill' : 'regular'} 
                      className={milestone.completed ? 'text-success' : 'text-muted-foreground'} 
                    />
                    <span className={milestone.completed ? 'text-foreground' : 'text-muted-foreground'}>
                      {milestone.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center gap-2 mb-1">
                  <ChartLine size={16} weight="duotone" className="text-success" />
                  <span className="text-sm font-semibold">Great progress!</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  You're 30% closer to your career goal
                </p>
              </div>

              <Button 
                variant="outline" 
                className="w-full" 
                size="sm"
                onClick={() => navigateTo('ai-assistant')}
              >
                <Rocket size={16} className="mr-2" />
                Create Career Roadmap
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap size={20} weight="duotone" />
                Upcoming Events
              </CardTitle>
              <CardDescription>Community gatherings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { date: 'Mar 25', title: 'IIT Aspirants Meetup', time: '6:00 PM', attendees: 45 },
                { date: 'Mar 28', title: 'Tech Career Q&A', time: '7:30 PM', attendees: 32 },
                { date: 'Apr 02', title: 'Startup Founders Circle', time: '5:00 PM', attendees: 28 },
              ].map((event, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer group">
                  <div className="text-center min-w-12 p-2 rounded-lg bg-primary/10">
                    <div className="text-xs font-semibold text-primary">{event.date.split(' ')[0]}</div>
                    <div className="text-xl font-bold">{event.date.split(' ')[1]}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm line-clamp-1">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.time} • {event.attendees} attending</p>
                  </div>
                  <Button size="sm" variant="ghost" className="flex-shrink-0">
                    Join
                  </Button>
                </div>
              ))}
              <Button variant="outline" className="w-full" size="sm" onClick={() => navigateTo('circles')}>
                View All Events
              </Button>
            </CardContent>
          </Card>

          {userTier === 'free' && (
            <Card className="border-secondary/50 bg-gradient-to-br from-secondary/10 to-accent/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Crown size={20} weight="fill" className="text-secondary" />
                  Upgrade to Premium
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  {[
                    'Unlimited AI queries',
                    '100 voice conversations/month',
                    '100% content access',
                    'Premium circles access',
                    'Career roadmap generator',
                    'Priority support',
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle size={14} weight="fill" className="text-success flex-shrink-0" />
                      <span className="text-xs">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full bg-gradient-to-r from-secondary to-accent hover:opacity-90" onClick={() => navigateTo('subscription')}>
                  <Sparkle size={16} className="mr-2" />
                  Upgrade for ₹333/mo
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck size={24} weight="duotone" className="text-primary" />
            Platform Features Available to You
          </CardTitle>
          <CardDescription>
            {userTier === 'free' ? 'Free tier includes essential features to get started' : 'Premium membership - all features unlocked'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: MagnifyingGlass, label: 'Search & Discovery', available: true, desc: 'Find reviews & colleges' },
              { icon: Star, label: 'Write Reviews', available: true, desc: 'Share your experiences' },
              { icon: Brain, label: 'AI Text Assistant', available: true, desc: `${aiQueryLimit - (aiQueriesUsed || 0)} queries left` },
              { icon: ChatCircle, label: 'Voice Conversations', available: true, desc: `${voiceLimit - (voiceConversationsUsed || 0)} sessions left` },
              { icon: Users, label: 'Public Circles', available: true, desc: 'Join communities' },
              { icon: BookOpen, label: 'Training Programs', available: true, desc: 'Free courses available' },
              { icon: Bell, label: 'Notifications', available: true, desc: 'Stay updated' },
              { icon: ChartBar, label: 'Analytics Dashboard', available: true, desc: 'Track your progress' },
              { icon: Lock, label: 'Premium Content', available: userTier === 'premium', desc: userTier === 'free' ? 'Upgrade to unlock' : 'Full access' },
              { icon: Rocket, label: 'Career Roadmaps', available: userTier === 'premium', desc: userTier === 'free' ? 'Premium feature' : 'AI-generated plans' },
              { icon: Crown, label: 'Premium Circles', available: userTier === 'premium', desc: userTier === 'free' ? 'Upgrade required' : 'Exclusive access' },
              { icon: ShieldCheck, label: 'Priority Support', available: userTier === 'premium', desc: userTier === 'free' ? 'Premium only' : 'Fast response' },
            ].map((feature, i) => (
              <div 
                key={i} 
                className={`flex items-start gap-3 p-3 rounded-lg border ${
                  feature.available 
                    ? 'bg-card hover:bg-muted/50' 
                    : 'bg-muted/30 opacity-60'
                } transition-colors`}
              >
                <div className={`p-2 rounded-lg ${feature.available ? 'bg-primary/10' : 'bg-muted'}`}>
                  <feature.icon size={20} weight="duotone" className={feature.available ? 'text-primary' : 'text-muted-foreground'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm flex items-center gap-2">
                    {feature.label}
                    {!feature.available && <Lock size={12} className="text-muted-foreground" />}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
