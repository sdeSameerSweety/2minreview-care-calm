import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, PencilSimple, Eye, ThumbsUp } from '@phosphor-icons/react'

export function MyReviews() {
  const reviews = [
    {
      id: '1',
      title: 'IIT Delhi CSE - Complete Campus Review',
      institution: 'IIT Delhi',
      category: 'Engineering',
      views: 1234,
      helpful: 89,
      date: '2024-02-15',
      status: 'published'
    },
    {
      id: '2',
      title: 'Placements at IIT Delhi Computer Science',
      institution: 'IIT Delhi',
      category: 'Placements',
      views: 2456,
      helpful: 142,
      date: '2024-02-10',
      status: 'published'
    },
    {
      id: '3',
      title: 'Campus Life and Hostel Facilities',
      institution: 'IIT Delhi',
      category: 'Campus Life',
      views: 876,
      helpful: 45,
      date: '2024-01-28',
      status: 'draft'
    },
  ]

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Reviews</h1>
          <p className="text-muted-foreground">
            Manage and track your reviews
          </p>
        </div>
        <Button className="gap-2">
          <PencilSimple size={20} />
          Write New Review
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Reviews</CardDescription>
            <CardTitle className="text-3xl">12</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Views</CardDescription>
            <CardTitle className="text-3xl">12.5K</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Helpful Votes</CardDescription>
            <CardTitle className="text-3xl">1.2K</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Reviews</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                <Star size={32} weight="duotone" className="text-secondary" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold mb-1">{review.title}</h3>
                    <p className="text-sm text-muted-foreground">{review.institution}</p>
                  </div>
                  <Badge variant={review.status === 'published' ? 'default' : 'secondary'}>
                    {review.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Eye size={16} />
                    <span>{review.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsUp size={16} />
                    <span>{review.helpful}</span>
                  </div>
                  <span>•</span>
                  <span>{new Date(review.date).toLocaleDateString()}</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">Edit</Button>
                  <Button size="sm" variant="outline">View</Button>
                  <Button size="sm" variant="ghost">Delete</Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
