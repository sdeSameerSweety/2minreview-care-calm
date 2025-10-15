import { useState } from 'react'
import { ArrowLeft, Star, MapPin, CheckCircle, BookmarkSimple, Share } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { getCollegeById } from '@/lib/search'

interface CollegeDetailPageProps {
  collegeId: string
  onBack: () => void
}

export default function CollegeDetailPage({ collegeId, onBack }: CollegeDetailPageProps) {
  const [activeTab, setActiveTab] = useState('reviews')
  const [reviewFilter, setReviewFilter] = useState('all')
  const [reviewSort, setReviewSort] = useState('helpful')

  const college = getCollegeById(collegeId)

  if (!college) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold mb-4">College not found</p>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    )
  }

  const ratingBreakdown = [
    { stars: 5, percentage: 45, count: 1280 },
    { stars: 4, percentage: 30, count: 854 },
    { stars: 3, percentage: 15, count: 427 },
    { stars: 2, percentage: 7, count: 199 },
    { stars: 1, percentage: 3, count: 87 }
  ]

  const dimensionRatings = [
    { name: 'Academics', rating: 4.2 },
    { name: 'Placements', rating: 4.5 },
    { name: 'Infrastructure', rating: 3.8 },
    { name: 'Faculty', rating: 4.0 },
    { name: 'Campus Life', rating: 4.3 }
  ]

  const mockReviews = [
    {
      id: 1,
      author: 'Rahul Kumar',
      avatar: '👨',
      role: 'B.Tech CSE, Batch 2020-2024',
      rating: 4.5,
      date: '2024-01-15',
      verified: true,
      title: 'Great College with Excellent Placements',
      content: 'The overall experience has been amazing. The faculty is supportive and the placement opportunities are excellent. Infrastructure could be better but overall worth it.',
      helpful: 234,
      notHelpful: 12
    },
    {
      id: 2,
      author: 'Priya Sharma',
      avatar: '👩',
      role: 'MBA, Batch 2022-2024',
      rating: 4.8,
      date: '2024-01-20',
      verified: true,
      title: 'Best Decision of My Life',
      content: 'The MBA program here is rigorous and industry-oriented. Got placed at a top MNC with a great package. Highly recommend!',
      helpful: 189,
      notHelpful: 5
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="ghost" size="sm" onClick={onBack} className="mb-4">
            <ArrowLeft size={20} className="mr-2" />
            Back
          </Button>

          <div className="flex items-start justify-between">
            <div className="flex gap-6">
              <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center text-5xl shadow-md">
                {college.logo}
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{college.name}</h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-3">
                  <MapPin size={16} />
                  {college.location}
                  <span>•</span>
                  <span>Established {college.established}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-primary px-3 py-2 rounded-lg text-white">
                    <Star size={24} weight="fill" />
                    <span className="text-2xl font-bold">{college.rating}</span>
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold">{college.reviewCount.toLocaleString()} Reviews</p>
                    <p className="text-muted-foreground">Verified ratings</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <BookmarkSimple size={20} />
              </Button>
              <Button variant="outline" size="icon">
                <Share size={20} />
              </Button>
              <Button>Write a Review</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Average Package</p>
            <p className="text-2xl font-bold text-primary">₹8.5 LPA</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Placement Rate</p>
            <p className="text-2xl font-bold text-primary">{college.placementRate}%</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Total Students</p>
            <p className="text-2xl font-bold text-primary">15,000+</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Campus Area</p>
            <p className="text-2xl font-bold text-primary">250 Acres</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full justify-start">
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="admissions">Admissions</TabsTrigger>
                <TabsTrigger value="placements">Placements</TabsTrigger>
                <TabsTrigger value="gallery">Gallery</TabsTrigger>
              </TabsList>

              <TabsContent value="reviews" className="mt-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-3">
                    <Select value={reviewFilter} onValueChange={setReviewFilter}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Reviews</SelectItem>
                        <SelectItem value="5">5 Star</SelectItem>
                        <SelectItem value="4">4 Star</SelectItem>
                        <SelectItem value="3">3 Star</SelectItem>
                        <SelectItem value="verified">Verified Only</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={reviewSort} onValueChange={setReviewSort}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="helpful">Most Helpful</SelectItem>
                        <SelectItem value="recent">Most Recent</SelectItem>
                        <SelectItem value="highest">Highest Rated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-6">
                  {mockReviews.map((review) => (
                    <Card key={review.id} className="p-6">
                      <div className="flex gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback>{review.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{review.author}</h4>
                                {review.verified && (
                                  <Badge variant="outline" className="gap-1">
                                    <CheckCircle size={12} weight="fill" className="text-success" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{review.role}</p>
                            </div>
                            <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                              <Star size={16} weight="fill" className="text-primary" />
                              <span className="font-semibold text-primary">{review.rating}</span>
                            </div>
                          </div>

                          <h5 className="font-semibold mb-2">{review.title}</h5>
                          <p className="text-sm text-foreground mb-3">{review.content}</p>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{new Date(review.date).toLocaleDateString()}</span>
                            <span>•</span>
                            <Button variant="ghost" size="sm" className="h-auto p-0 hover:text-primary">
                              👍 Helpful ({review.helpful})
                            </Button>
                            <Button variant="ghost" size="sm" className="h-auto p-0 hover:text-destructive">
                              👎 ({review.notHelpful})
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="about" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">About {college.name}</h3>
                  <p className="text-muted-foreground mb-4">
                    {college.name} is one of India's premier institutions offering world-class education
                    in {college.courses.join(', ')} and more. With state-of-the-art facilities and
                    experienced faculty, we are committed to shaping future leaders.
                  </p>
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium">Established:</span> {college.established}
                    </div>
                    <div>
                      <span className="font-medium">Type:</span> {college.type}
                    </div>
                    <div>
                      <span className="font-medium">Courses:</span> {college.courses.join(', ')}
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="admissions" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Admissions</h3>
                  <p className="text-muted-foreground">
                    Admission information and process details will be displayed here.
                  </p>
                </Card>
              </TabsContent>

              <TabsContent value="placements" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Placements</h3>
                  <p className="text-muted-foreground">
                    Placement statistics and top recruiters information will be displayed here.
                  </p>
                </Card>
              </TabsContent>

              <TabsContent value="gallery" className="mt-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Gallery</h3>
                  <p className="text-muted-foreground">
                    Campus photos and videos will be displayed here.
                  </p>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Rating Breakdown</h3>
              <div className="space-y-3">
                {ratingBreakdown.map((item) => (
                  <div key={item.stars} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-16">
                      <span className="text-sm font-medium">{item.stars}</span>
                      <Star size={14} weight="fill" className="text-primary" />
                    </div>
                    <Progress value={item.percentage} className="flex-1" />
                    <span className="text-xs text-muted-foreground w-12 text-right">
                      {item.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Dimension Ratings</h3>
              <div className="space-y-4">
                {dimensionRatings.map((dimension) => (
                  <div key={dimension.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{dimension.name}</span>
                      <span className="text-sm font-semibold text-primary">{dimension.rating}/5</span>
                    </div>
                    <Progress value={(dimension.rating / 5) * 100} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
