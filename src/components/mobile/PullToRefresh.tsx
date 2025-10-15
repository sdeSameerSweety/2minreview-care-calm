import { useState, useRef, useEffect } from 'react'
import { ArrowClockwise } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface PullToRefreshProps {
  onRefresh: () => Promise<void>
  children: React.ReactNode
  disabled?: boolean
}

export function PullToRefresh({ onRefresh, children, disabled = false }: PullToRefreshProps) {
  const [pulling, setPulling] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [pullDistance, setPullDistance] = useState(0)
  const startY = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const PULL_THRESHOLD = 80
  const MAX_PULL = 120

  const handleTouchStart = (e: TouchEvent) => {
    if (disabled || refreshing) return
    const scrollTop = containerRef.current?.scrollTop || window.scrollY
    if (scrollTop === 0) {
      startY.current = e.touches[0].clientY
    }
  }

  const handleTouchMove = (e: TouchEvent) => {
    if (disabled || refreshing || startY.current === 0) return
    
    const currentY = e.touches[0].clientY
    const distance = currentY - startY.current

    if (distance > 0) {
      setPulling(true)
      setPullDistance(Math.min(distance * 0.5, MAX_PULL))
      
      if (distance > 10) {
        e.preventDefault()
      }
    }
  }

  const handleTouchEnd = async () => {
    if (disabled || refreshing) return
    
    if (pullDistance >= PULL_THRESHOLD) {
      setRefreshing(true)
      try {
        await onRefresh()
      } finally {
        setRefreshing(false)
      }
    }
    
    setPulling(false)
    setPullDistance(0)
    startY.current = 0
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('touchstart', handleTouchStart, { passive: true })
    container.addEventListener('touchmove', handleTouchMove, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [pullDistance, refreshing, disabled])

  const rotation = (pullDistance / PULL_THRESHOLD) * 360

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-auto">
      <div
        className={cn(
          "absolute top-0 left-0 right-0 flex items-center justify-center transition-opacity z-50",
          (pulling || refreshing) ? "opacity-100" : "opacity-0"
        )}
        style={{
          height: `${pullDistance}px`,
        }}
      >
        <div className={cn(
          "w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg",
          refreshing && "animate-spin"
        )}>
          <ArrowClockwise 
            weight="bold" 
            className="w-5 h-5 text-primary-foreground"
            style={{
              transform: refreshing ? 'none' : `rotate(${rotation}deg)`,
              transition: 'transform 0.2s ease-out'
            }}
          />
        </div>
      </div>
      
      <div
        style={{
          transform: `translateY(${pullDistance}px)`,
          transition: pulling ? 'none' : 'transform 0.3s ease-out'
        }}
      >
        {children}
      </div>
    </div>
  )
}
