import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Review } from '@/lib/reviews'
import { StarRating } from './StarRating'
import { ThumbsUp, ChatCircle, ShieldCheck, Crown } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface ReviewCardProps {
  review: Review
  onClick?: () => void
}

export function ReviewCard({ review, onClick }: ReviewCardProps) {
  const snippet = review.content.slice(0, 150) + (review.content.length > 150 ? '...' : '')
  
  return (
    <Card
      className={cn(
        'group cursor-pointer transition-all duration-300',
        'hover:shadow-lg hover:-translate-y-1',
        review.isPremium && 'relative'
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="text-4xl">{review.entity.logo}</div>
          
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {review.entity.name}
                </h3>
                <p className="text-sm text-muted-foreground capitalize">
                  {review.entity.type}
                </p>
              </div>
              
              {review.isPremium && (
                <Badge variant="secondary" className="bg-secondary/20 text-secondary gap-1">
                  <Crown size={14} weight="fill" />
                  Premium
                </Badge>
              )}
            </div>

            <StarRating rating={review.rating} showNumber />

            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">
                  {review.userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{review.userName}</span>
              {review.verified === 'verified' && (
                <ShieldCheck size={16} weight="fill" className="text-success" />
              )}
              {review.verified === 'pending' && (
                <Badge variant="outline" className="text-xs">Pending</Badge>
              )}
            </div>

            <div>
              <h4 className="font-medium mb-1">{review.title}</h4>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {snippet}
              </p>
              <button className="text-sm text-primary font-medium mt-1 hover:underline">
                Read More
              </button>
            </div>

            {review.media.length > 0 && (
              <div className="flex gap-2">
                {review.media.slice(0, 3).map((media) => (
                  <div
                    key={media.id}
                    className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center"
                  >
                    {media.type === 'image' ? '🖼️' : '🎥'}
                  </div>
                ))}
                {review.media.length > 3 && (
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-sm font-medium">
                    +{review.media.length - 3}
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <ThumbsUp size={16} />
                <span>{review.helpful}</span>
              </div>
              <div className="flex items-center gap-1">
                <ChatCircle size={16} />
                <span>{review.comments}</span>
              </div>
            </div>
          </div>
        </div>

        {review.isPremium && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="text-center">
              <Crown size={32} weight="fill" className="text-secondary mx-auto mb-2" />
              <p className="font-semibold">Unlock with Premium</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
