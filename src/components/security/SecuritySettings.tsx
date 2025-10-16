import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Shield, Key, Clock, FileText } from '@phosphor-icons/react'
import { SessionManagement } from './SessionManagement'
import { TwoFactorAuth } from './TwoFactorAuth'
import { PasswordManagement } from './PasswordManagement'

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Security Settings</h2>
        <p className="text-muted-foreground">
          Manage your account security and authentication methods
        </p>
      </div>
      
      <Tabs defaultValue="password" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="password" className="flex items-center gap-2">
            <Key size={16} />
            <span className="hidden sm:inline">Password</span>
          </TabsTrigger>
          <TabsTrigger value="2fa" className="flex items-center gap-2">
            <Shield size={16} />
            <span className="hidden sm:inline">Two-Factor</span>
          </TabsTrigger>
          <TabsTrigger value="sessions" className="flex items-center gap-2">
            <Clock size={16} />
            <span className="hidden sm:inline">Sessions</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="password" className="space-y-4">
          <PasswordManagement />
        </TabsContent>
        
        <TabsContent value="2fa" className="space-y-4">
          <TwoFactorAuth />
        </TabsContent>
        
        <TabsContent value="sessions" className="space-y-4">
          <SessionManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}
