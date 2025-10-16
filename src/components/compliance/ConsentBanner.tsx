import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Cookie } from '@phosphor-icons/react'
import { useCompliance } from '@/lib/compliance'
import { toast } from 'sonner'

export function ConsentBanner() {
  const {
    consentBannerDismissed,
    consentPreferences,
    updateConsentPreferences,
    dismissConsentBanner,
  } = useCompliance()
  
  const [showPreferences, setShowPreferences] = useState(false)
  const [tempPreferences, setTempPreferences] = useState(consentPreferences)
  
  const handleAcceptAll = () => {
    updateConsentPreferences({
      essential: true,
      functional: true,
      analytics: true,
      marketing: true,
    })
    dismissConsentBanner()
    toast.success('Preferences saved')
  }
  
  const handleAcceptEssential = () => {
    updateConsentPreferences({
      essential: true,
      functional: false,
      analytics: false,
      marketing: false,
    })
    dismissConsentBanner()
    toast.success('Preferences saved')
  }
  
  const handleSavePreferences = () => {
    updateConsentPreferences(tempPreferences)
    dismissConsentBanner()
    setShowPreferences(false)
    toast.success('Preferences saved')
  }
  
  if (consentBannerDismissed) return null
  
  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="mx-auto max-w-6xl">
            <div className="bg-card border border-border shadow-2xl rounded-lg p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <Cookie size={24} className="text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-semibold">Cookie & Privacy Settings</h3>
                    <p className="text-sm text-muted-foreground">
                      We use cookies to enhance your experience, analyze site traffic, and personalize content. 
                      You can manage your preferences or learn more in our{' '}
                      <a href="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </a>
                      .
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowPreferences(true)}
                    className="w-full sm:w-auto"
                  >
                    Manage Preferences
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleAcceptEssential}
                    className="w-full sm:w-auto"
                  >
                    Essential Only
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleAcceptAll}
                    className="w-full sm:w-auto"
                  >
                    Accept All
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Cookie Preferences</DialogTitle>
            <DialogDescription>
              Choose which cookies you want to allow. Essential cookies are required for the site to function.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="space-y-0.5 flex-1 pr-4">
                <Label htmlFor="essential" className="text-base">Essential</Label>
                <p className="text-sm text-muted-foreground">
                  Required for core functionality
                </p>
              </div>
              <Switch
                id="essential"
                checked={true}
                disabled
              />
            </div>
            
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5 flex-1 pr-4">
                <Label htmlFor="functional" className="text-base">Functional</Label>
                <p className="text-sm text-muted-foreground">
                  Enhance your experience (e.g., saved preferences)
                </p>
              </div>
              <Switch
                id="functional"
                checked={tempPreferences.functional}
                onCheckedChange={(checked) => 
                  setTempPreferences({ ...tempPreferences, functional: checked })
                }
              />
            </div>
            
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5 flex-1 pr-4">
                <Label htmlFor="analytics" className="text-base">Analytics</Label>
                <p className="text-sm text-muted-foreground">
                  Help us understand how you use the site
                </p>
              </div>
              <Switch
                id="analytics"
                checked={tempPreferences.analytics}
                onCheckedChange={(checked) => 
                  setTempPreferences({ ...tempPreferences, analytics: checked })
                }
              />
            </div>
            
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="space-y-0.5 flex-1 pr-4">
                <Label htmlFor="marketing" className="text-base">Marketing</Label>
                <p className="text-sm text-muted-foreground">
                  Personalized content and offers
                </p>
              </div>
              <Switch
                id="marketing"
                checked={tempPreferences.marketing}
                onCheckedChange={(checked) => 
                  setTempPreferences({ ...tempPreferences, marketing: checked })
                }
              />
            </div>
          </div>
          
          <div className="flex gap-2 mt-4">
            <Button variant="outline" onClick={() => setShowPreferences(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSavePreferences} className="flex-1">
              Save Preferences
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
