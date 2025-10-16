interface LiveRegionProps {
  message: string
  priority?: 'polite' | 'assertive'
  atomic?: boolean
}

export function LiveRegion({ message, priority = 'polite', atomic = true }: LiveRegionProps) {
  if (!message) return null

  return (
    <div
      role="status"
      aria-live={priority}
      aria-atomic={atomic}
      className="sr-only"
    >
      {message}
    </div>
  )
}
