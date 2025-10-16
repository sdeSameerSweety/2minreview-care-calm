import { useEffect, useState } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Info } from '@phosphor-icons/react'

export function ReducedMotionAlert() {
  const [showAlert, setShowAlert] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setShowAlert(prefersReducedMotion)
  }, [])

  if (!showAlert) return null

  return (
    <Alert className="fixed bottom-4 right-4 max-w-sm z-50">
      <Info className="h-4 w-4" />
      <AlertDescription>
        Animations are reduced based on your system preferences.
      </AlertDescription>
    </Alert>
  )
}
