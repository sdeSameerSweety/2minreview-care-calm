import { useState, useEffect } from 'react'
import { X, Download } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { usePWAInstall } from '@/hooks/use-pwa-install'
import { useKV } from '@github/spark/hooks'

export function PWAInstallBanner() {
  const { isInstallable, isInstalled, promptInstall } = usePWAInstall()
  const [dismissed, setDismissed] = useKV<boolean>('pwa-install-dismissed', false)
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    if (isInstallable && !isInstalled && !dismissed) {
      const timer = setTimeout(() => setShowBanner(true), 3000)
      return () => clearTimeout(timer)
    }
  }, [isInstallable, isInstalled, dismissed])

  const handleInstall = async () => {
    const success = await promptInstall()
    if (success) {
      setShowBanner(false)
    }
  }

  const handleDismiss = () => {
    setDismissed(() => true)
    setShowBanner(false)
  }

  if (!showBanner) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-20 left-4 right-4 z-50 md:bottom-6 md:left-auto md:right-6 md:max-w-sm"
      >
        <Card className="p-4 shadow-2xl border-2">
          <button
            onClick={handleDismiss}
            className="absolute top-2 right-2 p-1 hover:bg-muted rounded-full transition-colors"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-start gap-3 pr-6">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground font-bold">2m</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm mb-1">
                Install 2minreview
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Get quick access and offline support
              </p>
              <Button
                onClick={handleInstall}
                size="sm"
                className="w-full"
              >
                <Download className="mr-2 w-4 h-4" />
                Add to Home Screen
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
