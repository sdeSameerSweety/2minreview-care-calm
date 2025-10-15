import { useEffect, useRef, useState } from 'react'
import { Spinner } from '@phosphor-icons/react'

interface InfiniteScrollProps {
  children: React.ReactNode
  onLoadMore: () => Promise<void>
  hasMore: boolean
  loading?: boolean
  threshold?: number
}

export function InfiniteScroll({ 
  children, 
  onLoadMore, 
  hasMore, 
  loading = false,
  threshold = 0.8 
}: InfiniteScrollProps) {
  const [isLoading, setIsLoading] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasMore || isLoading || loading) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const first = entries[0]
        if (first.isIntersecting && hasMore && !isLoading && !loading) {
          handleLoadMore()
        }
      },
      {
        threshold: 0.1,
        rootMargin: '100px'
      }
    )

    const sentinel = sentinelRef.current
    if (sentinel) {
      observerRef.current.observe(sentinel)
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [hasMore, isLoading, loading])

  const handleLoadMore = async () => {
    if (isLoading || loading || !hasMore) return
    
    setIsLoading(true)
    try {
      await onLoadMore()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div ref={containerRef} className="w-full">
      {children}
      
      {hasMore && (
        <div ref={sentinelRef} className="flex items-center justify-center py-8">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Spinner className="w-5 h-5 animate-spin" />
            <span className="text-sm">Loading more...</span>
          </div>
        </div>
      )}
      
      {!hasMore && !loading && (
        <div className="flex items-center justify-center py-8">
          <p className="text-sm text-muted-foreground">No more content</p>
        </div>
      )}
    </div>
  )
}
