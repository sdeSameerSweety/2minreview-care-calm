import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, PencilSimple, Eye, ThumbsUp } from '@phosphor-icons/react'
import { WriteReviewDialog } from '@/components/reviews'
import { useReviews } from '@/lib/reviews'

export function MyReviews() {
  const [showWriteDialog, setShowWriteDialog] = useState(false)
  const { reviews, submitReview } = useReviews()
  
  const myReviews = reviews.filter(r => r.userId === 'current_user')
  const totalViews = myReviews.reduce((sum, r) => sum + r.helpful * 10, 0)
  const totalHelpful = myReviews.reduce((sum, r) => sum + r.helpful, 0)

  return (
    <>
      <div className="space-y-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Reviews</h1>
            <p className="text-muted-foreground">
              Manage and track your reviews
            </p>
          </div>
          <Button className="gap-2" onClick={() => setShowWriteDialog(true)}>
            <PencilSimple size={20} />
            Write New Review
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Reviews</CardDescription>
              <CardTitle className="text-3xl">{myReviews.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Views</CardDescription>
              <CardTitle className="text-3xl">{(totalViews / 1000).toFixed(1)}K</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Helpful Votes</CardDescription>
              <CardTitle className="text-3xl">{totalHelpful}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Reviews</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {myReviews.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold mb-2">No reviews yet</h3>
                <p className="text-muted-foreground mb-6">
                  Share your experiences to help others make better decisions
                </p>
                <Button onClick={() => setShowWriteDialog(true)}>Write Your First Review</Button>
              </div>
            ) : (
              myReviews.map((review) => (
                <div
                  key={review.id}
                  className="flex gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-3xl">
                    {review.entity.logo}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold mb-1">{review.title}</h3>
                        <p className="text-sm text-muted-foreground">{review.entity.name}</p>
                      </div>
                      <Badge variant={review.verified === 'verified' ? 'default' : review.verified === 'pending' ? 'secondary' : 'outline'}>
                        {review.verified}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Star size={16} weight="fill" className="text-secondary" />
                        <span>{review.rating.toFixed(1)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye size={16} />
                        <span>{(review.helpful * 10).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsUp size={16} />
                        <span>{review.helpful}</span>
                      </div>
                      <span>•</span>
                      <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Edit</Button>
                      <Button size="sm" variant="outline">View</Button>
                      <Button size="sm" variant="ghost">Delete</Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <WriteReviewDialog
        open={showWriteDialog}
        onClose={() => setShowWriteDialog(false)}
        onSubmit={(data) => {
          submitReview(data)
          setShowWriteDialog(false)
        }}
      />
    </>
  )
}
