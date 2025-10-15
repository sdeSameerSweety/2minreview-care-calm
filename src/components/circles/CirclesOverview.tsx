import { useState } from 'react'
import { MagnifyingGlass, ArrowLeft, Users, Sparkle, Shield, Crown } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { useCircles, Circle, CircleType, ActivityLevel } from '@/lib/circles'
import { CircleDetailView } from './CircleDetailView'
import { CreateCircleModal } from './CreateCircleModal'
import { cn } from '@/lib/utils'

type FilterTab = 'all' | 'public' | 'verified' | 'premium' | 'my'
type SizeFilter = 'all' | 'small' | 'medium' | 'large' | 'xlarge'
type ActivityFilter = 'all' | 'very_active' | 'active' | 'moderate'

export function CirclesOverview() {
  const { allCircles, myCircles, joinCircle, leaveCircle, isJoined } = useCircles()
  const [selectedCircle, setSelectedCircle] = useState<Circle | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterTab, setFilterTab] = useState<FilterTab>('all')
  const [sizeFilter, setSizeFilter] = useState<SizeFilter>('all')
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filteredCircles = allCircles.filter(circle => {
    if (searchQuery && !circle.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !circle.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !circle.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))) {
      return false
    }

    if (filterTab === 'my' && !isJoined(circle.id)) return false
    if (filterTab === 'public' && circle.type !== 'public') return false
    if (filterTab === 'verified' && !circle.isVerified) return false
    if (filterTab === 'premium' && !circle.isPremium) return false

    if (sizeFilter !== 'all') {
      if (sizeFilter === 'small' && circle.memberCount >= 50) return false
      if (sizeFilter === 'medium' && (circle.memberCount < 50 || circle.memberCount >= 500)) return false
      if (sizeFilter === 'large' && (circle.memberCount < 500 || circle.memberCount >= 5000)) return false
      if (sizeFilter === 'xlarge' && circle.memberCount < 5000) return false
    }

    if (activityFilter !== 'all' && circle.activityLevel !== activityFilter) return false

    return true
  })

  const recommendedCircles = allCircles.filter(c => !isJoined(c.id)).slice(0, 4)

  if (selectedCircle) {
    return (
      <CircleDetailView
        circle={selectedCircle}
        isJoined={isJoined(selectedCircle.id)}
        onBack={() => setSelectedCircle(null)}
        onJoin={() => joinCircle(selectedCircle.id)}
        onLeave={() => leaveCircle(selectedCircle.id)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">Find Your Tribe</h1>
              <p className="text-muted-foreground text-lg">
                Join circles of students, professionals, and entrepreneurs
              </p>
            </div>
            <Button onClick={() => setShowCreateModal(true)} size="lg">
              <Sparkle className="mr-2" />
              Create Circle
            </Button>
          </div>

          <div className="relative">
            <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Search circles by topic, college, or interest..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          <aside className="w-64 shrink-0 space-y-6 sticky top-4 h-fit hidden lg:block">
            <div>
              <h3 className="font-semibold mb-3">Size</h3>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All Sizes' },
                  { value: 'small', label: '< 50 members' },
                  { value: 'medium', label: '50 - 500' },
                  { value: 'large', label: '500 - 5000' },
                  { value: 'xlarge', label: '5000+' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setSizeFilter(opt.value as SizeFilter)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-md transition-colors',
                      sizeFilter === opt.value
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Activity</h3>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All Activity' },
                  { value: 'very_active', label: 'Very Active' },
                  { value: 'active', label: 'Active' },
                  { value: 'moderate', label: 'Moderate' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setActivityFilter(opt.value as ActivityFilter)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-md transition-colors',
                      activityFilter === opt.value
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <Tabs value={filterTab} onValueChange={(v) => setFilterTab(v as FilterTab)} className="mb-6">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="public">Public</TabsTrigger>
                <TabsTrigger value="verified">Verified</TabsTrigger>
                <TabsTrigger value="premium">Premium</TabsTrigger>
                <TabsTrigger value="my">
                  My Circles
                  {myCircles.length > 0 && (
                    <Badge variant="secondary" className="ml-2">{myCircles.length}</Badge>
                  )}
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {filterTab === 'all' && recommendedCircles.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Based on Your Interests</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {recommendedCircles.map(circle => (
                    <CircleCard
                      key={circle.id}
                      circle={circle}
                      isJoined={isJoined(circle.id)}
                      onJoin={joinCircle}
                      onLeave={leaveCircle}
                      onClick={() => setSelectedCircle(circle)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="mb-4">
              <h2 className="text-2xl font-bold">
                {filterTab === 'my' ? 'My Circles' : 'All Circles'}
                <span className="text-muted-foreground ml-2">({filteredCircles.length})</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCircles.map(circle => (
                <CircleCard
                  key={circle.id}
                  circle={circle}
                  isJoined={isJoined(circle.id)}
                  onJoin={joinCircle}
                  onLeave={leaveCircle}
                  onClick={() => setSelectedCircle(circle)}
                />
              ))}
            </div>

            {filteredCircles.length === 0 && (
              <div className="text-center py-16">
                <Users size={64} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No circles found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search query</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showCreateModal && (
        <CreateCircleModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  )
}

interface CircleCardProps {
  circle: Circle
  isJoined: boolean
  onJoin: (id: string) => void
  onLeave: (id: string) => void
  onClick: () => void
}

function CircleCard({ circle, isJoined, onJoin, onLeave, onClick }: CircleCardProps) {
  const activityDot = {
    very_active: 'bg-green-500',
    active: 'bg-blue-500',
    moderate: 'bg-yellow-500',
  }

  return (
    <Card className="hover:shadow-lg transition-all cursor-pointer group overflow-hidden">
      <div className="h-24 bg-gradient-to-br from-primary/20 to-secondary/20 relative overflow-hidden">
        {circle.coverImage && (
          <img src={circle.coverImage} alt="" className="w-full h-full object-cover opacity-60" />
        )}
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3" onClick={onClick}>
            <div className="text-4xl">{circle.icon || '👥'}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold group-hover:text-primary transition-colors">
                  {circle.name}
                </h3>
                {circle.isVerified && (
                  <Shield weight="fill" className="text-blue-500" size={16} />
                )}
                {circle.isPremium && (
                  <Crown weight="fill" className="text-amber-500" size={16} />
                )}
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent onClick={onClick}>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Users size={16} />
            <span>{circle.memberCount.toLocaleString()} members</span>
          </div>
          <div className="flex items-center gap-1">
            <div className={cn('w-2 h-2 rounded-full', activityDot[circle.activityLevel])} />
            <span className="capitalize">{circle.activityLevel.replace('_', ' ')}</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {circle.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {circle.topics.slice(0, 3).map(topic => (
            <Badge key={topic} variant="secondary" className="text-xs">
              {topic}
            </Badge>
          ))}
          {circle.topics.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{circle.topics.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={(e) => {
            e.stopPropagation()
            isJoined ? onLeave(circle.id) : onJoin(circle.id)
          }}
          className="w-full"
          variant={isJoined ? 'outline' : 'default'}
        >
          {isJoined ? 'Joined ✓' : 'Join'}
        </Button>
      </CardFooter>
    </Card>
  )
}
