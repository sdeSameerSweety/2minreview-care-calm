import { useState, useRef } from 'react'
import { BookmarkSimple, ShareNetwork } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { motion, useMotionValue, useTransform } from 'framer-motion'

interface SwipeableCardProps {
  children: React.ReactNode
  onSwipeRight?: () => void
  onSwipeLeft?: () => void
  rightActionLabel?: string
  leftActionLabel?: string
  rightActionIcon?: React.ReactNode
  leftActionIcon?: React.ReactNode
  disabled?: boolean
}

export function SwipeableCard({
  children,
  onSwipeRight,
  onSwipeLeft,
  rightActionLabel = 'Save',
  leftActionLabel = 'Share',
  rightActionIcon = <BookmarkSimple weight="fill" className="w-6 h-6" />,
  leftActionIcon = <ShareNetwork weight="fill" className="w-6 h-6" />,
  disabled = false
}: SwipeableCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  
  const SWIPE_THRESHOLD = 100
  
  const rightBgOpacity = useTransform(x, [0, SWIPE_THRESHOLD], [0, 1])
  const leftBgOpacity = useTransform(x, [-SWIPE_THRESHOLD, 0], [1, 0])
  
  const rightIconScale = useTransform(x, [0, SWIPE_THRESHOLD], [0.5, 1])
  const leftIconScale = useTransform(x, [-SWIPE_THRESHOLD, 0], [1, 0.5])

  const handleDragEnd = (_event: any, info: any) => {
    setIsDragging(false)
    
    if (disabled) return
    
    const offset = info.offset.x
    
    if (offset > SWIPE_THRESHOLD && onSwipeRight) {
      onSwipeRight()
    } else if (offset < -SWIPE_THRESHOLD && onSwipeLeft) {
      onSwipeLeft()
    }
  }

  return (
    <div className="relative overflow-hidden rounded-lg touch-pan-y">
      <motion.div
        className="absolute inset-0 bg-success flex items-center justify-start px-6"
        style={{ opacity: rightBgOpacity }}
      >
        <motion.div 
          className="flex flex-col items-center gap-1"
          style={{ scale: rightIconScale }}
        >
          <div className="text-success-foreground">
            {rightActionIcon}
          </div>
          <span className="text-xs font-semibold text-success-foreground">
            {rightActionLabel}
          </span>
        </motion.div>
      </motion.div>
      
      <motion.div
        className="absolute inset-0 bg-primary flex items-center justify-end px-6"
        style={{ opacity: leftBgOpacity }}
      >
        <motion.div 
          className="flex flex-col items-center gap-1"
          style={{ scale: leftIconScale }}
        >
          <div className="text-primary-foreground">
            {leftActionIcon}
          </div>
          <span className="text-xs font-semibold text-primary-foreground">
            {leftActionLabel}
          </span>
        </motion.div>
      </motion.div>
      
      <motion.div
        ref={cardRef}
        drag={disabled ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={handleDragEnd}
        style={{ x }}
        className={cn(
          "relative bg-card",
          isDragging && "cursor-grabbing"
        )}
      >
        {children}
      </motion.div>
    </div>
  )
}
