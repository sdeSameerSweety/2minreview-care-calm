import { useState } from 'react'
import { Review } from '@/lib/reviews'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { StarRating } from './StarRating'
import {
  ThumbsUp,
  ThumbsDown,
  ShareNetwork,
  Warning,
  ShieldCheck,
  CaretLeft,
  ChatCircle,
  LinkedinLogo,
  Envelope,
  FileText,
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Textarea } from '@/components/ui/textarea'

interface ReviewDetailPageProps {
  review: Review
  onBack: () => void
  onVote: (reviewId: string, vote: 'up' | 'down') => void
  userVote?: 'up' | 'down'
  relatedReviews: Review[]
  onReviewClick: (reviewId: string) => void
}

export function ReviewDetailPage({
  review,
  onBack,
  onVote,
  userVote,
  relatedReviews,
  onReviewClick,
}: ReviewDetailPageProps) {
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied to clipboard!')
  }

  const handleReport = () => {
    toast.info('Report submitted', {
      description: 'Our team will review this content shortly.',
    })
  }

  const handleCommentSubmit = () => {
    if (!newComment.trim()) return
    toast.success('Comment posted!')
    setNewComment('')
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <CaretLeft size={20} className="mr-1" />
            Back to Reviews
          </Button>

          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <button onClick={onBack} className="hover:text-foreground">
              Reviews
            </button>
            <span>/</span>
            <span className="capitalize">{review.entity.type}</span>
            <span>/</span>
            <span className="text-foreground">{review.entity.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-5xl">{review.entity.logo}</div>
                <div>
                  <h1 className="text-3xl font-bold">{review.entity.name}</h1>
                  <p className="text-muted-foreground capitalize">{review.entity.type}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-6">
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-3xl font-bold text-primary mb-1">
                  {review.entity.averageRating.toFixed(1)}
                </div>
                <StarRating rating={review.entity.averageRating} />
                <p className="text-sm text-muted-foreground mt-2">Average Rating</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-3xl font-bold mb-1">{review.entity.totalReviews}</div>
                <p className="text-sm text-muted-foreground">Total Reviews</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <div className="text-3xl font-bold mb-1">{review.entity.verifiedPercentage}%</div>
                <p className="text-sm text-muted-foreground">Verified</p>
              </div>
            </div>

            <Button className="w-full" size="lg">
              Write Your Review
            </Button>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-xl font-semibold">
                    {review.userName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-semibold">{review.userName}</h3>
                    {review.verified === 'verified' && (
                      <ShieldCheck size={20} weight="fill" className="text-success" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Credibility Score: {review.credibilityScore}</span>
                    <span>•</span>
                    <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {review.verified === 'verified' && (
                <div className="flex gap-2">
                  <Badge variant="outline" className="gap-1">
                    <LinkedinLogo size={14} />
                    LinkedIn
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <Envelope size={14} />
                    Email
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <FileText size={14} />
                    Document
                  </Badge>
                </div>
              )}
            </div>

            <div className="mb-6">
              <StarRating rating={review.rating} size={28} showNumber className="mb-4" />
              <h2 className="text-2xl font-bold mb-4">{review.title}</h2>
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <h4 className="font-semibold mb-3">Dimension Ratings</h4>
                <div className="space-y-3">
                  {review.dimensionRatings.map((dr) => (
                    <div key={dr.dimension} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{dr.dimension}</span>
                        <span className="text-muted-foreground">{dr.rating.toFixed(1)}/5.0</span>
                      </div>
                      <Progress value={(dr.rating / 5) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {review.content}
                </p>
              </div>

              {(review.pros.length > 0 || review.cons.length > 0) && (
                <>
                  <Separator />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {review.pros.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-3 text-success">Pros</h4>
                        <ul className="space-y-2">
                          {review.pros.map((pro, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-success mt-0.5">✓</span>
                              <span className="text-sm">{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {review.cons.length > 0 && (
                      <div>
                        <h4 className="font-semibold mb-3 text-destructive">Cons</h4>
                        <ul className="space-y-2">
                          {review.cons.map((con, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-destructive mt-0.5">✗</span>
                              <span className="text-sm">{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </>
              )}

              {review.dateRange && (
                <>
                  <Separator />
                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">Duration:</span> {review.dateRange.from} to{' '}
                    {review.dateRange.to}
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Button
                  variant={userVote === 'up' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onVote(review.id, 'up')}
                  className="gap-2"
                >
                  <ThumbsUp size={16} weight={userVote === 'up' ? 'fill' : 'regular'} />
                  Helpful ({review.helpful})
                </Button>
                <Button
                  variant={userVote === 'down' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onVote(review.id, 'down')}
                >
                  <ThumbsDown size={16} weight={userVote === 'down' ? 'fill' : 'regular'} />
                </Button>
              </div>

              <Button variant="outline" size="sm" onClick={handleShare} className="gap-2">
                <ShareNetwork size={16} />
                Share
              </Button>

              <Button variant="outline" size="sm" onClick={handleReport} className="gap-2">
                <Warning size={16} />
                Report
              </Button>
            </div>

            <Separator />

            <div className="mt-6">
              <Button
                variant="ghost"
                onClick={() => setShowComments(!showComments)}
                className="gap-2"
              >
                <ChatCircle size={20} />
                {review.comments} Comments
              </Button>

              {showComments && (
                <div className="mt-6 space-y-4">
                  <div className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea
                        placeholder="Add a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        rows={3}
                      />
                      <Button
                        size="sm"
                        className="mt-2"
                        onClick={handleCommentSubmit}
                        disabled={!newComment.trim()}
                      >
                        Post Comment
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4 ml-11">
                    <p className="text-sm text-muted-foreground">
                      No comments yet. Be the first to comment!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {relatedReviews.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold mb-6">Others also reviewed...</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedReviews.slice(0, 4).map((relatedReview) => (
                <Card
                  key={relatedReview.id}
                  className="cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => onReviewClick(relatedReview.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-3xl">{relatedReview.entity.logo}</div>
                      <div>
                        <h4 className="font-semibold">{relatedReview.entity.name}</h4>
                        <StarRating rating={relatedReview.rating} size={16} showNumber />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {relatedReview.content}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
