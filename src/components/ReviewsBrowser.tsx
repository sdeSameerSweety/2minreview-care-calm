import { useState } from 'react'
import { ReviewsListingPage } from './reviews/ReviewsListingPage'
import { ReviewDetailPage } from './reviews/ReviewDetailPage'
import { WriteReviewDialog } from './reviews/WriteReviewDialog'
import { useReviews, generateMockReviews } from '@/lib/reviews'

type View = 'list' | 'detail'

export function ReviewsBrowser() {
  const [view, setView] = useState<View>('list')
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null)
  const [showWriteDialog, setShowWriteDialog] = useState(false)
  
  const { filterReviews, voteHelpful, submitReview, userVotes } = useReviews()
  
  const allReviews = filterReviews({
    entityTypes: [],
    minRating: 0,
    verifiedOnly: false,
    language: [],
    sortBy: 'recent',
    searchQuery: '',
  })
  
  const selectedReview = allReviews.find(r => r.id === selectedReviewId)
  
  const handleReviewClick = (reviewId: string) => {
    setSelectedReviewId(reviewId)
    setView('detail')
  }
  
  const handleBack = () => {
    setView('list')
    setSelectedReviewId(null)
  }
  
  const getRelatedReviews = () => {
    if (!selectedReview) return []
    return allReviews
      .filter(r => 
        r.id !== selectedReview.id && 
        (r.entity.type === selectedReview.entity.type || r.entity.id === selectedReview.entity.id)
      )
      .slice(0, 4)
  }

  if (view === 'detail' && selectedReview) {
    return (
      <ReviewDetailPage
        review={selectedReview}
        onBack={handleBack}
        onVote={voteHelpful}
        userVote={userVotes[selectedReview.id]}
        relatedReviews={getRelatedReviews()}
        onReviewClick={handleReviewClick}
      />
    )
  }

  return (
    <>
      <ReviewsListingPage
        onWriteReview={() => setShowWriteDialog(true)}
        onReviewClick={handleReviewClick}
      />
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
