import { Star, StarHalf } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { ReactElement } from 'react'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: number
  showNumber?: boolean
  interactive?: boolean
  onChange?: (rating: number) => void
  className?: string
}

export function StarRating({
  rating,
  maxRating = 5,
  size = 20,
  showNumber = false,
  interactive = false,
  onChange,
  className,
}: StarRatingProps) {
  const stars: ReactElement[] = []
  
  for (let i = 1; i <= maxRating; i++) {
    const filled = i <= Math.floor(rating)
    const half = i === Math.ceil(rating) && rating % 1 !== 0
    
    stars.push(
      <button
        key={i}
        type="button"
        disabled={!interactive}
        onClick={() => interactive && onChange?.(i)}
        onMouseEnter={(e) => {
          if (interactive) {
            const target = e.currentTarget
            const rect = target.getBoundingClientRect()
            const x = e.clientX - rect.left
            const isHalf = x < rect.width / 2
            onChange?.(isHalf ? i - 0.5 : i)
          }
        }}
        className={cn(
          'relative transition-all duration-200',
          interactive && 'cursor-pointer hover:scale-110',
          !interactive && 'cursor-default'
        )}
      >
        {half ? (
          <div className="relative">
            <Star size={size} weight="regular" className="text-muted" />
            <div className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
              <StarHalf size={size} weight="fill" className="text-secondary" />
            </div>
          </div>
        ) : filled ? (
          <Star size={size} weight="fill" className="text-secondary" />
        ) : (
          <Star size={size} weight="regular" className="text-muted" />
        )}
      </button>
    )
  }
  
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {stars}
      {showNumber && (
        <span className="ml-1 text-sm font-medium text-foreground">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}
