import { useNotifications } from '@/lib/notifications'
import type { NotificationPreferences as NotificationPrefs } from '@/lib/notifications'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'

export function NotificationPreferences() {
  const { preferences, setPreferences } = useNotifications()

  const handleToggle = (key: keyof NotificationPrefs) => {
    if (!preferences) return
    setPreferences({
      ...preferences,
      [key]: !(preferences as any)[key]
    })
    toast.success('Preference updated')
  }

  const handleFrequencyChange = (value: string) => {
    if (!preferences) return
    setPreferences({
      ...preferences,
      frequency: value as 'realtime' | 'daily' | 'weekly'
    })
    toast.success('Frequency updated')
  }

  const handleChannelToggle = (channel: 'inApp' | 'email' | 'push') => {
    if (!preferences) return
    setPreferences({
      ...preferences,
      channels: {
        ...preferences.channels,
        [channel]: !preferences.channels[channel]
      }
    })
    toast.success('Channel preference updated')
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Notification Preferences</h2>
        <p className="text-muted-foreground">Manage how and when you receive notifications</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Notification Types</CardTitle>
          <CardDescription>Choose which notifications you want to receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="review-likes">Review Likes</Label>
              <p className="text-sm text-muted-foreground">When someone likes your review</p>
            </div>
            <Switch
              id="review-likes"
              checked={preferences?.reviewLikes}
              onCheckedChange={() => handleToggle('reviewLikes')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="review-comments">Review Comments</Label>
              <p className="text-sm text-muted-foreground">When someone comments on your review</p>
            </div>
            <Switch
              id="review-comments"
              checked={preferences?.reviewComments}
              onCheckedChange={() => handleToggle('reviewComments')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="circle-activity">Circle Activity</Label>
              <p className="text-sm text-muted-foreground">Updates from circles you've joined</p>
            </div>
            <Switch
              id="circle-activity"
              checked={preferences?.circleActivity}
              onCheckedChange={() => handleToggle('circleActivity')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="mentions">Mentions</Label>
              <p className="text-sm text-muted-foreground">When someone mentions you (@username)</p>
            </div>
            <Switch
              id="mentions"
              checked={preferences?.mentions}
              onCheckedChange={() => handleToggle('mentions')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="ai-insights">AI Insights</Label>
              <p className="text-sm text-muted-foreground">Personalized AI recommendations and insights</p>
            </div>
            <Switch
              id="ai-insights"
              checked={preferences?.aiInsights}
              onCheckedChange={() => handleToggle('aiInsights')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="platform-updates">Platform Updates</Label>
              <p className="text-sm text-muted-foreground">Important updates and new features</p>
            </div>
            <Switch
              id="platform-updates"
              checked={preferences?.platformUpdates}
              onCheckedChange={() => handleToggle('platformUpdates')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="marketing">Marketing Emails</Label>
              <p className="text-sm text-muted-foreground">Product updates, tips, and offers (opt-in)</p>
            </div>
            <Switch
              id="marketing"
              checked={preferences?.marketing}
              onCheckedChange={() => handleToggle('marketing')}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Frequency</CardTitle>
          <CardDescription>How often you want to receive notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup 
            value={preferences?.frequency || 'realtime'} 
            onValueChange={handleFrequencyChange}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="realtime" id="realtime" />
              <Label htmlFor="realtime" className="font-normal cursor-pointer">
                <div>
                  <p className="font-medium">Real-time</p>
                  <p className="text-sm text-muted-foreground">Get notifications as they happen</p>
                </div>
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="daily" id="daily" />
              <Label htmlFor="daily" className="font-normal cursor-pointer">
                <div>
                  <p className="font-medium">Daily digest</p>
                  <p className="text-sm text-muted-foreground">One summary email per day</p>
                </div>
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="weekly" id="weekly" />
              <Label htmlFor="weekly" className="font-normal cursor-pointer">
                <div>
                  <p className="font-medium">Weekly digest</p>
                  <p className="text-sm text-muted-foreground">One summary email per week</p>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notification Channels</CardTitle>
          <CardDescription>Where you want to receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="in-app">In-App</Label>
              <p className="text-sm text-muted-foreground">Notifications within the platform</p>
            </div>
            <Switch
              id="in-app"
              checked={preferences?.channels?.inApp}
              onCheckedChange={() => handleChannelToggle('inApp')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="email">Email</Label>
              <p className="text-sm text-muted-foreground">Email notifications to your inbox</p>
            </div>
            <Switch
              id="email"
              checked={preferences?.channels?.email}
              onCheckedChange={() => handleChannelToggle('email')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="push">Push Notifications</Label>
              <p className="text-sm text-muted-foreground">Browser push notifications (PWA)</p>
            </div>
            <Switch
              id="push"
              checked={preferences?.channels?.push}
              onCheckedChange={() => handleChannelToggle('push')}
              disabled
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Push notifications require PWA installation
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
