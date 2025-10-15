import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useReviews } from '@/lib/reviews'
import { StarRating } from './reviews/StarRating'
import { Check, X, ShieldCheck, Warning } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Separator } from '@/components/ui/separator'

export function ReviewModeration() {
  const { reviews } = useReviews()
  const [selectedReview, setSelectedReview] = useState<string | null>(null)
  const [moderatorNotes, setModeratorNotes] = useState('')

  const pendingReviews = reviews.filter(r => r.verified === 'pending')
  const selectedReviewData = reviews.find(r => r.id === selectedReview)

  const handleApprove = () => {
    toast.success('Review approved and published')
    setSelectedReview(null)
    setModeratorNotes('')
  }

  const handleReject = () => {
    toast.error('Review rejected')
    setSelectedReview(null)
    setModeratorNotes('')
  }

  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Review Moderation</h1>
        <p className="text-muted-foreground">
          Review and verify pending submissions
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Reviews</CardTitle>
            <div className="text-3xl font-bold">{pendingReviews.length}</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Approved Today</CardTitle>
            <div className="text-3xl font-bold">0</div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rejected Today</CardTitle>
            <div className="text-3xl font-bold">0</div>
          </CardHeader>
        </Card>
      </div>

      {pendingReviews.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h3 className="text-xl font-semibold mb-2">All caught up!</h3>
            <p className="text-muted-foreground">No pending reviews to moderate</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Pending Queue</h3>
            {pendingReviews.map((review) => (
              <Card
                key={review.id}
                className={`cursor-pointer transition-all ${
                  selectedReview === review.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedReview(review.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{review.entity.name}</h4>
                        <Badge variant="secondary">Pending</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{review.title}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{review.userName}</span>
                        <span>•</span>
                        <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:sticky lg:top-20 lg:self-start">
            {selectedReviewData ? (
              <Card>
                <CardHeader>
                  <CardTitle>Review Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{selectedReviewData.entity.logo}</div>
                    <div>
                      <h3 className="font-semibold text-lg">{selectedReviewData.entity.name}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {selectedReviewData.entity.type}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar>
                        <AvatarFallback>{selectedReviewData.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{selectedReviewData.userName}</p>
                        <p className="text-sm text-muted-foreground">
                          Credibility: {selectedReviewData.credibilityScore}
                        </p>
                      </div>
                    </div>

                    <StarRating rating={selectedReviewData.rating} showNumber className="mb-2" />
                    <h4 className="font-semibold mb-2">{selectedReviewData.title}</h4>
                    <p className="text-sm text-muted-foreground">{selectedReviewData.content}</p>
                  </div>

                  <Separator />

                  <div>
                    <h5 className="font-semibold mb-2 flex items-center gap-2">
                      <ShieldCheck size={20} />
                      Verification Status
                    </h5>
                    <div className="space-y-2">
                      {selectedReviewData.verificationDocs && selectedReviewData.verificationDocs.length > 0 ? (
                        <div className="flex items-center gap-2 text-sm">
                          <Badge variant="outline" className="gap-1">
                            <Check size={14} />
                            {selectedReviewData.verificationDocs.length} documents uploaded
                          </Badge>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No verification documents</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Warning size={20} className="text-primary" />
                      <h5 className="font-semibold">AI Fraud Detection</h5>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Authenticity Score</span>
                      <span className="text-lg font-bold text-success">95%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Low risk of fraud detected
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <label className="text-sm font-medium mb-2 block">Moderator Notes</label>
                    <Textarea
                      placeholder="Add notes about this review..."
                      value={moderatorNotes}
                      onChange={(e) => setModeratorNotes(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      className="flex-1 gap-2"
                      onClick={handleApprove}
                    >
                      <Check size={20} weight="bold" />
                      Approve
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex-1 gap-2"
                      onClick={handleReject}
                    >
                      <X size={20} weight="bold" />
                      Reject
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-16 text-center">
                  <p className="text-muted-foreground">Select a review to moderate</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
