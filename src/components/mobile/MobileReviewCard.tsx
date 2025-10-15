import { Star, ThumbsUp, BookmarkSimple, ShareNetwork, Check } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { SwipeableCard } from './SwipeableCard'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface MobileReviewCardProps {
  review: {
    id: string
    author: {
      name: string
      avatar?: string
      role: string
      verified: boolean
    }
    rating: number
    title: string
    content: string
    helpful: number
    date: string
    entity: {
      name: string
      type: string
    }
  }
  onSave?: (id: string) => void
  onShare?: (id: string) => void
  onClick?: (id: string) => void
}

export function MobileReviewCard({ review, onSave, onShare, onClick }: MobileReviewCardProps) {
  const [saved, setSaved] = useState(false)
  const [helpfulVoted, setHelpfulVoted] = useState(false)

  const handleSave = () => {
    setSaved(!saved)
    onSave?.(review.id)
    toast.success(saved ? 'Removed from saved' : 'Saved to bookmarks')
  }

  const handleShare = () => {
    onShare?.(review.id)
    toast.success('Share options opened')
  }

  const handleHelpful = () => {
    setHelpfulVoted(!helpfulVoted)
    toast.success('Thanks for your feedback!')
  }

  return (
    <SwipeableCard
      onSwipeRight={handleSave}
      onSwipeLeft={handleShare}
      rightActionLabel={saved ? 'Saved' : 'Save'}
      leftActionLabel="Share"
    >
      <Card 
        className="border-0 border-b rounded-none p-4 active:bg-muted/50 transition-colors"
        onClick={() => onClick?.(review.id)}
      >
        <div className="flex items-start gap-3 mb-3">
          <Avatar className="w-10 h-10 flex-shrink-0">
            <AvatarImage src={review.author.avatar} />
            <AvatarFallback>{review.author.name[0]}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm truncate">
                {review.author.name}
              </span>
              {review.author.verified && (
                <Badge variant="secondary" className="px-1.5 py-0 text-[10px] h-4">
                  <Check className="w-3 h-3" />
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {review.author.role} • {review.date}
            </p>
          </div>

          <div className="flex items-center gap-1 flex-shrink-0">
            <Star weight="fill" className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold">{review.rating}</span>
          </div>
        </div>

        <div className="mb-3">
          <h3 className="font-semibold text-sm mb-1 line-clamp-2">
            {review.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {review.content}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {review.entity.name}
          </Badge>

          <div className="flex items-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleHelpful()
              }}
              className={cn(
                "flex items-center gap-1 text-xs transition-colors",
                helpfulVoted ? "text-primary" : "text-muted-foreground"
              )}
            >
              <ThumbsUp 
                weight={helpfulVoted ? "fill" : "regular"} 
                className="w-4 h-4" 
              />
              <span>{review.helpful + (helpfulVoted ? 1 : 0)}</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                handleSave()
              }}
              className={cn(
                "p-1 transition-colors",
                saved ? "text-primary" : "text-muted-foreground"
              )}
            >
              <BookmarkSimple 
                weight={saved ? "fill" : "regular"} 
                className="w-5 h-5" 
              />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation()
                handleShare()
              }}
              className="p-1 text-muted-foreground"
            >
              <ShareNetwork className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Card>
    </SwipeableCard>
  )
}
