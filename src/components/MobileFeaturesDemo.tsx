import { useState } from 'react'
import { MobileLayout } from '@/components/mobile/MobileLayout'
import { FloatingActionButton } from '@/components/mobile/FloatingActionButton'
import { PullToRefresh } from '@/components/mobile/PullToRefresh'
import { InfiniteScroll } from '@/components/mobile/InfiniteScroll'
import { MobileReviewCard } from '@/components/mobile/MobileReviewCard'
import { MobileSearchModal } from '@/components/mobile/MobileSearchModal'
import { BottomSheet } from '@/components/mobile/BottomSheet'
import { MobileOnboarding } from '@/components/mobile/MobileOnboarding'
import { Button } from '@/components/ui/button'
import { Sparkle, GraduationCap, Users, Lightbulb } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'

export function MobileFeaturesDemo() {
  const [activeTab, setActiveTab] = useState('home')
  const [searchOpen, setSearchOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [reviews, setReviews] = useState(generateMockReviews(10))
  const [hasMore, setHasMore] = useState(true)

  const onboardingSlides = [
    {
      title: 'Authentic Reviews',
      description: 'Read verified reviews from real students and professionals to make informed decisions.',
      image: '',
      icon: <GraduationCap weight="fill" className="w-16 h-16" />
    },
    {
      title: 'AI-Powered Guidance',
      description: 'Get personalized career advice and college recommendations from our AI assistant.',
      image: '',
      icon: <Sparkle weight="fill" className="w-16 h-16" />
    },
    {
      title: 'Supportive Community',
      description: 'Connect with peers, find mentors, and grow together in your career journey.',
      image: '',
      icon: <Users weight="fill" className="w-16 h-16" />
    },
    {
      title: 'Start Your Journey',
      description: 'Join thousands of students and professionals transforming their careers.',
      image: '',
      icon: <Lightbulb weight="fill" className="w-16 h-16" />
    }
  ]

  const handleRefresh = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    setReviews(generateMockReviews(10))
  }

  const handleLoadMore = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    const newReviews = generateMockReviews(5)
    setReviews([...reviews, ...newReviews])
    
    if (reviews.length >= 30) {
      setHasMore(false)
    }
  }

  const handleSearch = (query: string) => {
    console.log('Searching for:', query)
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-4 p-4">
            <Card className="p-6 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
              <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
              <p className="text-sm opacity-90 mb-4">
                Continue your career transformation journey
              </p>
              <Button variant="secondary" size="sm">
                View Dashboard
              </Button>
            </Card>

            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Recent Reviews</h3>
              <Button variant="ghost" size="sm" onClick={() => setFilterOpen(true)}>
                Filters
              </Button>
            </div>

            <PullToRefresh onRefresh={handleRefresh}>
              <InfiniteScroll
                onLoadMore={handleLoadMore}
                hasMore={hasMore}
              >
                <div className="space-y-0">
                  {reviews.map((review) => (
                    <MobileReviewCard
                      key={review.id}
                      review={review}
                      onSave={(id) => console.log('Saved:', id)}
                      onShare={(id) => console.log('Shared:', id)}
                      onClick={(id) => console.log('Clicked:', id)}
                    />
                  ))}
                </div>
              </InfiniteScroll>
            </PullToRefresh>
          </div>
        )

      case 'discover':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Discover</h2>
            <p className="text-muted-foreground">
              Tap the search icon in the top bar to explore colleges, courses, and more.
            </p>
          </div>
        )

      case 'ai':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">AI Assistant</h2>
            <p className="text-muted-foreground">
              Your AI-powered career guidance assistant.
            </p>
          </div>
        )

      case 'community':
        return (
          <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Community</h2>
            <p className="text-muted-foreground">
              Connect with peers and mentors.
            </p>
          </div>
        )

      default:
        return null
    }
  }

  if (showOnboarding) {
    return (
      <MobileOnboarding
        slides={onboardingSlides}
        onComplete={() => setShowOnboarding(false)}
        onSkip={() => setShowOnboarding(false)}
      />
    )
  }

  return (
    <>
      <MobileLayout
        activeTab={activeTab}
        onTabChange={setActiveTab}
        user={{
          name: 'Rahul Kumar',
          email: 'rahul@example.com',
          avatar: undefined
        }}
        onSettingsClick={() => console.log('Settings')}
        onHelpClick={() => console.log('Help')}
        onLogoutClick={() => console.log('Logout')}
        onNotificationClick={() => setSearchOpen(true)}
        notificationCount={3}
      >
        {renderContent()}

        {activeTab === 'home' && (
          <FloatingActionButton
            type="ai"
            onClick={() => setActiveTab('ai')}
            label="Ask AI"
          />
        )}
      </MobileLayout>

      <MobileSearchModal
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onSearch={handleSearch}
      />

      <BottomSheet
        open={filterOpen}
        onOpenChange={setFilterOpen}
        title="Filters"
        description="Refine your search results"
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Rating</label>
            <div className="flex gap-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <Button key={rating} variant="outline" size="sm">
                  {rating}★
                </Button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Type</label>
            <div className="flex flex-wrap gap-2">
              {['All', 'College', 'Course', 'Company'].map((type) => (
                <Button key={type} variant="outline" size="sm">
                  {type}
                </Button>
              ))}
            </div>
          </div>
          <Button className="w-full">Apply Filters</Button>
        </div>
      </BottomSheet>

      <div className="fixed top-4 right-4 z-50">
        <Button
          onClick={() => setShowOnboarding(true)}
          variant="outline"
          size="sm"
        >
          Show Onboarding
        </Button>
      </div>
    </>
  )
}

function generateMockReviews(count: number) {
  const entities = [
    { name: 'IIT Delhi', type: 'College' },
    { name: 'IIM Ahmedabad', type: 'College' },
    { name: 'Google India', type: 'Company' },
    { name: 'Computer Science', type: 'Course' }
  ]

  const titles = [
    'Excellent academic environment',
    'Great learning experience',
    'Outstanding faculty and facilities',
    'Highly recommend for aspiring engineers',
    'Best decision of my career'
  ]

  const roles = [
    'B.Tech Student',
    'MBA Graduate',
    'Software Engineer',
    'Alumni'
  ]

  return Array.from({ length: count }, (_, i) => ({
    id: `review-${Date.now()}-${i}`,
    author: {
      name: `User ${i + 1}`,
      avatar: undefined,
      role: roles[Math.floor(Math.random() * roles.length)],
      verified: Math.random() > 0.5
    },
    rating: 3 + Math.floor(Math.random() * 3),
    title: titles[Math.floor(Math.random() * titles.length)],
    content: 'This is a sample review content that demonstrates the mobile review card functionality. The content can be quite long and will be truncated with line-clamp.',
    helpful: Math.floor(Math.random() * 50),
    date: `${Math.floor(Math.random() * 30) + 1} days ago`,
    entity: entities[Math.floor(Math.random() * entities.length)]
  }))
}
