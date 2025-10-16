import { useState, useEffect } from 'react'
import { useLazyLoad } from '@/lib/performance'
import { cn } from '@/lib/utils'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
  blurDataURL?: string
  sizes?: string
  srcSet?: string
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  objectFit = 'cover',
  blurDataURL,
  sizes,
  srcSet,
}: OptimizedImageProps) {
  const { ref, shouldLoad } = useLazyLoad()
  const [isLoaded, setIsLoaded] = useState(false)
  const [isError, setIsError] = useState(false)

  const load = priority || shouldLoad

  useEffect(() => {
    if (load && src) {
      const img = new Image()
      img.onload = () => setIsLoaded(true)
      img.onerror = () => setIsError(true)
      img.src = src
    }
  }, [load, src])

  if (isError) {
    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center justify-center bg-muted text-muted-foreground',
          className
        )}
        style={{ width, height }}
        role="img"
        aria-label={alt}
      >
        <span className="text-sm">Image unavailable</span>
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={cn('relative overflow-hidden', className)}
      style={{ width, height }}
    >
      {blurDataURL && !isLoaded && (
        <img
          src={blurDataURL}
          alt=""
          className={cn(
            'absolute inset-0 w-full h-full blur-sm transition-opacity duration-300',
            isLoaded ? 'opacity-0' : 'opacity-100'
          )}
          style={{ objectFit }}
          aria-hidden="true"
        />
      )}
      
      {load && (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={cn(
            'w-full h-full transition-opacity duration-300',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
          style={{ objectFit }}
          onLoad={() => setIsLoaded(true)}
          onError={() => setIsError(true)}
          sizes={sizes}
          srcSet={srcSet}
        />
      )}
      
      {!load && !blurDataURL && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}
    </div>
  )
}
