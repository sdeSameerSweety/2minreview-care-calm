import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useIsMobile } from '@/hooks/use-mobile'
import { DeviceMobile } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'

export function MobileDemoToggle({ onToggle }: { onToggle: () => void }) {
  const isMobile = useIsMobile()

  if (!isMobile) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Card className="p-4 shadow-xl max-w-xs">
          <div className="flex items-start gap-3">
            <DeviceMobile className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1">
                Mobile Features Available
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Resize your browser to &lt; 768px or use DevTools mobile view
              </p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <Button
      onClick={onToggle}
      className="fixed bottom-20 right-4 z-40 shadow-xl md:bottom-6"
      size="sm"
    >
      <DeviceMobile className="mr-2 w-4 h-4" />
      Try Mobile Demo
    </Button>
  )
}
