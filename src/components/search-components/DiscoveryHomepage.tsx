import { useState } from 'react'
import { ArrowRight, TrendUp, Sparkle, GraduationCap, BookOpen, Buildings, Wrench, Play } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Star, MapPin } from '@phosphor-icons/react'
import { getColleges } from '@/lib/search'

interface DiscoveryHomepageProps {
  onNavigate: (view: string, params?: any) => void
}

export default function DiscoveryHomepage({ onNavigate }: DiscoveryHomepageProps) {
  const [collegeFilter, setCollegeFilter] = useState('engineering')
  const colleges = getColleges()

  const trendingReviews = [
    {
      id: 1,
      title: 'VIT Vellore Placement Experience 2024',
      college: 'VIT Vellore',
      views: 12543,
      rating: 4.5
    },
    {
      id: 2,
      title: 'IIT Delhi Campus Life Review',
      college: 'IIT Delhi',
      views: 9821,
      rating: 4.8
    },
    {
      id: 3,
      title: 'BITS Pilani Worth the Fee?',
      college: 'BITS Pilani',
      views: 8734,
      rating: 4.3
    }
  ]

  const recommendedContent = [
    {
      id: 1,
      type: 'review',
      title: 'Complete Guide to JEE Preparation',
      author: 'Rahul Kumar',
      reason: 'Because you viewed IIT Delhi'
    },
    {
      id: 2,
      type: 'college',
      title: 'NIT Trichy',
      rating: 4.6,
      location: 'Tiruchirappalli, Tamil Nadu',
      reason: 'Similar to colleges you saved'
    }
  ]

  const categories = [
    { id: 'colleges', name: 'Colleges', icon: <GraduationCap size={32} />, count: 2500, color: 'bg-primary/10 text-primary' },
    { id: 'courses', name: 'Courses', icon: <BookOpen size={32} />, count: 5400, color: 'bg-secondary/10 text-secondary' },
    { id: 'companies', name: 'Companies', icon: <Buildings size={32} />, count: 1200, color: 'bg-accent/10 text-accent' },
    { id: 'tools', name: 'Tools', icon: <Wrench size={32} />, count: 850, color: 'bg-success/10 text-success' }
  ]

  const successStories = [
    {
      id: 1,
      title: 'From Tier-3 to Google',
      author: 'Priya Sharma',
      thumbnail: '🎓',
      duration: '12:45'
    },
    {
      id: 2,
      title: 'Cracked UPSC in First Attempt',
      author: 'Vikram Singh',
      thumbnail: '📚',
      duration: '15:30'
    },
    {
      id: 3,
      title: 'Built Startup from College',
      author: 'Anjali Mehta',
      thumbnail: '🚀',
      duration: '18:20'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        <section>
          <div className="flex items-center gap-2 mb-6">
            <TrendUp size={24} className="text-destructive" />
            <h2 className="text-2xl font-bold">Trending Now</h2>
            <Badge variant="destructive" className="ml-2">🔥 Hot</Badge>
          </div>
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 min-w-max">
              {trendingReviews.map((review) => (
                <Card
                  key={review.id}
                  className="w-80 p-6 hover:shadow-lg transition-all cursor-pointer flex-shrink-0"
                  onClick={() => onNavigate('review', { id: review.id })}
                >
                  <Badge variant="destructive" className="mb-3">Trending 🔥</Badge>
                  <h3 className="text-lg font-semibold mb-2">{review.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{review.college}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star size={16} weight="fill" className="text-primary" />
                      <span className="font-medium">{review.rating}</span>
                    </div>
                    <span className="text-muted-foreground">{review.views.toLocaleString()} views</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-6">
            <Sparkle size={24} className="text-primary" />
            <h2 className="text-2xl font-bold">Recommended For You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedContent.map((content) => (
              <Card
                key={content.id}
                className="p-6 hover:shadow-lg transition-all cursor-pointer"
              >
                <Badge variant="outline" className="mb-3">{content.reason}</Badge>
                <h3 className="text-lg font-semibold mb-2">{content.title}</h3>
                {content.type === 'review' && (
                  <p className="text-sm text-muted-foreground">by {content.author}</p>
                )}
                {content.type === 'college' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Star size={14} weight="fill" className="text-primary" />
                      <span className="text-sm font-medium">{content.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin size={14} />
                      {content.location}
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Top Colleges</h2>
            <Button variant="link" onClick={() => onNavigate('browse-colleges')}>
              View All <ArrowRight size={16} className="ml-1" />
            </Button>
          </div>

          <Tabs value={collegeFilter} onValueChange={setCollegeFilter} className="mb-6">
            <TabsList>
              <TabsTrigger value="engineering">Engineering</TabsTrigger>
              <TabsTrigger value="mba">MBA</TabsTrigger>
              <TabsTrigger value="medical">Medical</TabsTrigger>
              <TabsTrigger value="law">Law</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="space-y-4">
            {colleges.map((college, idx) => (
              <Card
                key={college.id}
                className="p-6 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => onNavigate('college-detail', { id: college.id })}
              >
                <div className="flex items-center gap-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg text-2xl font-bold text-primary">
                    #{idx + 1}
                  </div>
                  <div className="text-4xl">{college.logo}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{college.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin size={14} />
                      {college.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-primary/10 px-3 py-2 rounded">
                    <Star size={18} weight="fill" className="text-primary" />
                    <span className="font-semibold text-primary text-lg">{college.rating}</span>
                  </div>
                  <Button variant="outline">View Reviews</Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Success Stories</h2>
            <Button variant="link">
              View All <ArrowRight size={16} className="ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story) => (
              <Card
                key={story.id}
                className="group overflow-hidden cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-6xl">
                  {story.thumbnail}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play size={28} weight="fill" className="text-primary ml-1" />
                    </div>
                  </div>
                  <Badge className="absolute top-3 right-3">{story.duration}</Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{story.title}</h3>
                  <p className="text-sm text-muted-foreground">by {story.author}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Card
                key={category.id}
                className={`p-8 hover:shadow-lg transition-all cursor-pointer ${category.color}`}
                onClick={() => onNavigate(`browse-${category.id}`)}
              >
                <div className="text-center space-y-4">
                  <div className="flex justify-center">{category.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                    <p className="text-sm opacity-80">{category.count.toLocaleString()}+</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Latest Reviews</h2>
            <Button variant="outline" size="sm">
              <span className="mr-2">↻</span> Refresh
            </Button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-6 hover:shadow-lg transition-all cursor-pointer">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>👤</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">Review Title {i}</h4>
                      <Badge variant="secondary" className="text-xs">Just posted</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Great experience overall. The faculty and placement opportunities are excellent...
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star size={14} weight="fill" className="text-primary" />
                        4.5
                      </div>
                      <span>•</span>
                      <span>2 minutes ago</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
