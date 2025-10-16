import { Button } from '@/components/ui/button'
import { useSkipToContent } from '@/lib/accessibility'

export function SkipToContent() {
  const skipToMain = useSkipToContent()

  return (
    <Button
      onClick={skipToMain}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50"
      variant="default"
    >
      Skip to main content
    </Button>
  )
}
