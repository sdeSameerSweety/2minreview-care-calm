import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { WifiSlash, ArrowClockwise } from '@phosphor-icons/react'
import { useOnlineStatus } from '@/hooks/use-online-status'

interface OfflinePageProps {
  onRetry?: () => void
}

export function OfflinePage({ onRetry }: OfflinePageProps) {
  const isOnline = useOnlineStatus()

  if (isOnline) {
    onRetry?.()
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-muted/20 to-background">
      <Card className="max-w-2xl w-full p-8 md:p-12 text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
              <WifiSlash className="w-12 h-12 text-muted-foreground" weight="fill" />
            </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            You're offline
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            It looks like you've lost your internet connection. Some content may still be accessible from your cache.
          </p>
        </div>

        <div className="space-y-3">
          <Button onClick={onRetry} size="lg" className="gap-2">
            <ArrowClockwise className="w-5 h-5" />
            Retry Connection
          </Button>
          
          <p className="text-sm text-muted-foreground">
            We'll automatically reconnect when your internet is back
          </p>
        </div>

        <div className="pt-4 border-t space-y-2">
          <p className="text-sm font-medium text-foreground">Offline Tips:</p>
          <ul className="text-sm text-muted-foreground space-y-1 max-w-md mx-auto text-left list-disc list-inside">
            <li>Check your WiFi or mobile data connection</li>
            <li>Try moving to an area with better signal</li>
            <li>Previously viewed content may still be accessible</li>
          </ul>
        </div>
      </Card>
    </div>
  )
}
