import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { WarningCircle, ArrowClockwise, Envelope } from '@phosphor-icons/react'

interface ServerErrorPageProps {
  onRetry?: () => void
  onContactSupport?: () => void
}

export function ServerErrorPage({ onRetry, onContactSupport }: ServerErrorPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-muted/20 to-background">
      <Card className="max-w-2xl w-full p-8 md:p-12 text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center">
              <WarningCircle className="w-12 h-12 text-destructive" weight="fill" />
            </div>
          </div>
          
          <div className="text-6xl font-bold text-muted-foreground">500</div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Something went wrong on our end
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            We're experiencing technical difficulties. Our team has been notified and is working to fix the issue.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={onRetry} size="lg" className="gap-2">
            <ArrowClockwise className="w-5 h-5" />
            Try Again
          </Button>
          <Button onClick={onContactSupport} variant="outline" size="lg" className="gap-2">
            <Envelope className="w-5 h-5" />
            Contact Support
          </Button>
        </div>

        <div className="pt-4 border-t">
          <p className="text-sm text-muted-foreground">
            If the problem persists, please reach out to us at{' '}
            <a href="mailto:support@2minreview.in" className="text-primary hover:underline font-medium">
              support@2minreview.in
            </a>
          </p>
        </div>
      </Card>
    </div>
  )
}
