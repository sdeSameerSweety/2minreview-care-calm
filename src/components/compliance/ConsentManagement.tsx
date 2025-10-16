import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Cookie, CheckCircle } from '@phosphor-icons/react'
import { useCompliance } from '@/lib/compliance'
import { toast } from 'sonner'

export function ConsentManagement() {
  const { consentPreferences, updateConsentPreferences } = useCompliance()
  
  const handleToggleConsent = (key: keyof typeof consentPreferences, value: boolean) => {
    updateConsentPreferences({ [key]: value })
    toast.success('Preferences updated')
  }
  
  const handleFrequencyChange = (value: string) => {
    toast.success(`Notification frequency set to ${value}`)
  }
  
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Cookie size={20} weight="fill" className="text-primary" />
              <h3 className="font-semibold">Cookie & Data Preferences</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Control how we collect and use your data. Essential cookies are always enabled.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="space-y-0.5 flex-1 pr-4">
                  <div className="flex items-center gap-2">
                    <Label className="text-base">Essential</Label>
                    <CheckCircle size={16} weight="fill" className="text-success" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Required for core functionality like authentication and security
                  </p>
                </div>
                <Switch checked={true} disabled />
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5 flex-1 pr-4">
                  <Label htmlFor="functional" className="text-base">Functional</Label>
                  <p className="text-sm text-muted-foreground">
                    Remember your preferences like language and region settings
                  </p>
                </div>
                <Switch
                  id="functional"
                  checked={consentPreferences.functional}
                  onCheckedChange={(checked) => handleToggleConsent('functional', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5 flex-1 pr-4">
                  <Label htmlFor="analytics" className="text-base">Analytics</Label>
                  <p className="text-sm text-muted-foreground">
                    Help us understand how you use the platform to improve your experience
                  </p>
                </div>
                <Switch
                  id="analytics"
                  checked={consentPreferences.analytics}
                  onCheckedChange={(checked) => handleToggleConsent('analytics', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5 flex-1 pr-4">
                  <Label htmlFor="marketing" className="text-base">Marketing</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive personalized content, recommendations, and special offers
                  </p>
                </div>
                <Switch
                  id="marketing"
                  checked={consentPreferences.marketing}
                  onCheckedChange={(checked) => handleToggleConsent('marketing', checked)}
                />
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t">
            <h4 className="font-medium mb-4">Notification Frequency</h4>
            <RadioGroup defaultValue="realtime" onValueChange={handleFrequencyChange}>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="realtime" id="realtime" />
                <Label htmlFor="realtime" className="flex-1 cursor-pointer">
                  <div>
                    <p className="font-medium">Real-time</p>
                    <p className="text-sm text-muted-foreground">Get notified as things happen</p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="daily" id="daily" />
                <Label htmlFor="daily" className="flex-1 cursor-pointer">
                  <div>
                    <p className="font-medium">Daily digest</p>
                    <p className="text-sm text-muted-foreground">Receive a summary once per day</p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="weekly" id="weekly" />
                <Label htmlFor="weekly" className="flex-1 cursor-pointer">
                  <div>
                    <p className="font-medium">Weekly digest</p>
                    <p className="text-sm text-muted-foreground">Receive a summary once per week</p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>
      
      <Alert>
        <AlertDescription className="text-xs">
          Last updated: {new Date(consentPreferences.lastUpdated).toLocaleDateString()}. 
          Your preferences are automatically saved. Learn more in our{' '}
          <a href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</a>.
        </AlertDescription>
      </Alert>
    </div>
  )
}
