import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'

interface NotificationSettings {
  emailNotifications: boolean
  pushNotifications: boolean
  reviewComments: boolean
  circleInvites: boolean
  weeklyDigest: boolean
  productUpdates: boolean
}

interface PrivacySettings {
  profileVisibility: 'public' | 'connections' | 'private'
  showEmail: boolean
  showLocation: boolean
  showEducation: boolean
  showSkills: boolean
}

export function SettingsPage() {
  const { user } = useAuth()
  const [language, setLanguage] = useKV<'en' | 'hi'>('language', 'en')
  const [notifications, setNotifications] = useKV<NotificationSettings>('notification_settings', {
    emailNotifications: true,
    pushNotifications: true,
    reviewComments: true,
    circleInvites: true,
    weeklyDigest: false,
    productUpdates: true,
  })
  const [privacy, setPrivacy] = useKV<PrivacySettings>('privacy_settings', {
    profileVisibility: 'public',
    showEmail: false,
    showLocation: true,
    showEducation: true,
    showSkills: true,
  })
  const [userTier] = useKV<'free' | 'premium'>('user_tier', 'free')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }
    toast.success('Password updated successfully!')
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const updateNotification = (key: keyof NotificationSettings, value: boolean) => {
    setNotifications((current) => ({ ...current!, [key]: value }))
    toast.success('Notification settings updated')
  }

  const updatePrivacy = (key: keyof PrivacySettings, value: boolean | string) => {
    setPrivacy((current) => ({ ...current!, [key]: value }))
    toast.success('Privacy settings updated')
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      <Tabs defaultValue="account" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="language">Language</TabsTrigger>
          <TabsTrigger value="subscription">Subscription</TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Update your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={user?.email} disabled />
                <p className="text-xs text-muted-foreground">
                  Email address cannot be changed. Contact support if needed.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+91 98765 43210" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Ensure your account stays secure</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="current-password">Current Password</Label>
                <Input
                  id="current-password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <Button onClick={handlePasswordChange}>Update Password</Button>
            </CardContent>
          </Card>

          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>Irreversible actions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="destructive" className="w-full">
                Delete Account
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                This action cannot be undone. All your data will be permanently deleted.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what notifications you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive notifications via email
                  </p>
                </div>
                <Switch
                  checked={notifications?.emailNotifications}
                  onCheckedChange={(checked) => updateNotification('emailNotifications', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive push notifications in browser
                  </p>
                </div>
                <Switch
                  checked={notifications?.pushNotifications}
                  onCheckedChange={(checked) => updateNotification('pushNotifications', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Review Comments</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified when someone comments on your reviews
                  </p>
                </div>
                <Switch
                  checked={notifications?.reviewComments}
                  onCheckedChange={(checked) => updateNotification('reviewComments', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Circle Invites</Label>
                  <p className="text-sm text-muted-foreground">
                    Notifications about circle invitations
                  </p>
                </div>
                <Switch
                  checked={notifications?.circleInvites}
                  onCheckedChange={(checked) => updateNotification('circleInvites', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Weekly Digest</Label>
                  <p className="text-sm text-muted-foreground">
                    Weekly summary of platform activity
                  </p>
                </div>
                <Switch
                  checked={notifications?.weeklyDigest}
                  onCheckedChange={(checked) => updateNotification('weeklyDigest', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Product Updates</Label>
                  <p className="text-sm text-muted-foreground">
                    News about new features and improvements
                  </p>
                </div>
                <Switch
                  checked={notifications?.productUpdates}
                  onCheckedChange={(checked) => updateNotification('productUpdates', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <CardDescription>Control who can see your information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Profile Visibility</Label>
                <Select
                  value={privacy?.profileVisibility}
                  onValueChange={(value) => updatePrivacy('profileVisibility', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public - Anyone can view</SelectItem>
                    <SelectItem value="connections">Connections Only</SelectItem>
                    <SelectItem value="private">Private - Only me</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">What others can see</h4>

                <div className="flex items-center justify-between">
                  <Label>Email Address</Label>
                  <Switch
                    checked={privacy?.showEmail}
                    onCheckedChange={(checked) => updatePrivacy('showEmail', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>Location</Label>
                  <Switch
                    checked={privacy?.showLocation}
                    onCheckedChange={(checked) => updatePrivacy('showLocation', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>Education History</Label>
                  <Switch
                    checked={privacy?.showEducation}
                    onCheckedChange={(checked) => updatePrivacy('showEducation', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>Skills & Interests</Label>
                  <Switch
                    checked={privacy?.showSkills}
                    onCheckedChange={(checked) => updatePrivacy('showSkills', checked)}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="font-medium">Data & Privacy</h4>
                <p className="text-sm text-muted-foreground">
                  We comply with India's Digital Personal Data Protection Act (DPDP) 2023
                </p>
                <div className="flex gap-2 mt-3">
                  <Button variant="outline" size="sm">Download My Data</Button>
                  <Button variant="outline" size="sm">Data Deletion Request</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="language" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Language Preferences</CardTitle>
              <CardDescription>Choose your preferred language</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Interface Language</Label>
                <Select
                  value={language || 'en'}
                  onValueChange={(value: 'en' | 'hi') => {
                    setLanguage(value)
                    toast.success('Language updated')
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <p className="text-sm text-muted-foreground">
                More regional languages coming soon!
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscription" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>Manage your subscription</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg capitalize">{userTier} Tier</h3>
                    <p className="text-sm text-muted-foreground">
                      {userTier === 'free'
                        ? 'Basic features with limited AI queries'
                        : 'Full access to all features'}
                    </p>
                  </div>
                  {userTier === 'free' && (
                    <Button>Upgrade to Premium</Button>
                  )}
                </div>

                {userTier === 'premium' && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Next billing date</span>
                        <span className="font-medium">April 1, 2024</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Amount</span>
                        <span className="font-medium">₹299/month</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      Cancel Subscription
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {userTier === 'free' && (
            <Card className="border-secondary/50 bg-gradient-to-br from-secondary/5 to-accent/5">
              <CardHeader>
                <CardTitle>Upgrade to Premium</CardTitle>
                <CardDescription>Unlock the full potential of 2minreview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>Unlimited AI queries</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>Exclusive content access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>Ad-free experience</span>
                  </li>
                </ul>

                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">₹299</span>
                  <span className="text-muted-foreground">/month</span>
                </div>

                <Button className="w-full" size="lg">
                  Upgrade Now
                </Button>
              </CardContent>
            </Card>
          )}

          {userTier === 'premium' && (
            <Card>
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { date: 'March 1, 2024', amount: '₹299', status: 'Paid' },
                    { date: 'February 1, 2024', amount: '₹299', status: 'Paid' },
                    { date: 'January 1, 2024', amount: '₹299', status: 'Paid' },
                  ].map((invoice, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">{invoice.date}</p>
                        <p className="text-sm text-muted-foreground">{invoice.status}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">{invoice.amount}</span>
                        <Button variant="ghost" size="sm">Download</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
