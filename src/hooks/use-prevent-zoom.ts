import { useEffect } from 'react'

export function usePreventZoom() {
  useEffect(() => {
    const preventDefault = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault()
      }
    }

    document.addEventListener('touchstart', preventDefault, { passive: false })
    document.addEventListener('gesturestart', preventDefault as any)

    return () => {
      document.removeEventListener('touchstart', preventDefault)
      document.removeEventListener('gesturestart', preventDefault as any)
    }
  }, [])
}
