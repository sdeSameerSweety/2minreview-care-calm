import { WifiSlash, ArrowClockwise } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface OfflineIndicatorProps {
  isOnline: boolean
  onRetry?: () => void
}

export function OfflineIndicator({ isOnline, onRetry }: OfflineIndicatorProps) {
  if (isOnline) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-destructive text-destructive-foreground py-2 px-4 safe-area-top">
      <div className="flex items-center justify-center gap-2 text-sm font-medium">
        <WifiSlash weight="fill" className="w-4 h-4" />
        <span>You're offline</span>
      </div>
    </div>
  )
}

export function OfflinePage({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center p-6">
      <Card className="max-w-sm w-full p-8 text-center space-y-6">
        <div className="w-20 h-20 mx-auto bg-muted rounded-full flex items-center justify-center">
          <WifiSlash weight="fill" className="w-10 h-10 text-muted-foreground" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">You're Offline</h2>
          <p className="text-muted-foreground">
            Check your internet connection and try again.
          </p>
        </div>

        <Button onClick={onRetry} className="w-full">
          <ArrowClockwise className="mr-2 w-5 h-5" />
          Try Again
        </Button>
      </Card>
    </div>
  )
}
