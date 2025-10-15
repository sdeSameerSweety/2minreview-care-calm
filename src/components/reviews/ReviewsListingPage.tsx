import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { defaultFilters, useReviews } from '@/lib/reviews'
import { ReviewFilters } from './ReviewFilters'
import { ReviewCard } from './ReviewCard'
import { MagnifyingGlass, PencilSimple } from '@phosphor-icons/react'
import { Skeleton } from '@/components/ui/skeleton'

interface ReviewsListingPageProps {
  onWriteReview: () => void
  onReviewClick: (reviewId: string) => void
}

export function ReviewsListingPage({ onWriteReview, onReviewClick }: ReviewsListingPageProps) {
  const { filterReviews } = useReviews()
  const [filters, setFilters] = useState(defaultFilters)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredReviews = filterReviews({ ...filters, searchQuery })

  const handleSearch = () => {
    setFilters({ ...filters, searchQuery })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Discover Authentic Reviews
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from real people. Make informed decisions about your career journey.
            </p>
          </div>

          <div className="max-w-2xl mx-auto flex gap-2">
            <Input
              placeholder="Search for colleges, courses, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="h-12"
            />
            <Button onClick={handleSearch} size="lg">
              <MagnifyingGlass size={20} />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-semibold">
              {filteredReviews.length} Reviews Found
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Browse through authentic experiences
            </p>
          </div>
          <Button onClick={onWriteReview} size="lg" className="gap-2">
            <PencilSimple size={20} />
            Write Your Review
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <ReviewFilters
              filters={filters}
              onFiltersChange={setFilters}
              onReset={() => setFilters(defaultFilters)}
            />
          </div>

          <div className="lg:col-span-3">
            {filteredReviews.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold mb-2">No reviews yet</h3>
                <p className="text-muted-foreground mb-6">
                  Be the first to share your experience!
                </p>
                <Button onClick={onWriteReview}>Write First Review</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filteredReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    onClick={() => onReviewClick(review.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ReviewsListingSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <Skeleton className="h-12 w-96 mx-auto mb-4" />
            <Skeleton className="h-6 w-[500px] mx-auto" />
          </div>
          <div className="max-w-2xl mx-auto">
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Skeleton className="h-[600px] w-full" />
          </div>
          <div className="lg:col-span-3 space-y-6">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
