import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Desktop, DeviceMobile, DeviceTablet, MapPin, Clock, SignOut, Warning } from '@phosphor-icons/react'
import { useSecurity } from '@/lib/security'
import { formatDistanceToNow } from 'date-fns'
import { toast } from 'sonner'

export function SessionManagement() {
  const { sessions, terminateSession, terminateAllSessions } = useSecurity()
  const [showLogoutAllDialog, setShowLogoutAllDialog] = useState(false)
  
  const handleLogoutSession = (sessionId: string) => {
    terminateSession(sessionId)
    toast.success('Session terminated successfully')
  }
  
  const handleLogoutAll = () => {
    terminateAllSessions(true)
    setShowLogoutAllDialog(false)
    toast.success('All other sessions terminated')
  }
  
  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case 'mobile':
        return <DeviceMobile size={20} weight="fill" />
      case 'tablet':
        return <DeviceTablet size={20} weight="fill" />
      default:
        return <Desktop size={20} weight="fill" />
    }
  }
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Active Sessions</h3>
          <p className="text-sm text-muted-foreground">
            Manage devices where you're currently signed in
          </p>
        </div>
        {sessions.length > 1 && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setShowLogoutAllDialog(true)}
          >
            Log Out All Devices
          </Button>
        )}
      </div>
      
      <div className="space-y-3">
        {sessions.map((session) => (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="text-primary mt-1">
                      {getDeviceIcon(session.deviceInfo.deviceType)}
                    </div>
                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-medium">
                          {session.deviceInfo.browser} on {session.deviceInfo.os}
                        </h4>
                        {session.isCurrentSession && (
                          <Badge variant="default">Current Session</Badge>
                        )}
                      </div>
                      
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          <span>
                            {session.location.city}, {session.location.country}
                          </span>
                          <span className="text-xs">({session.location.ip})</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={14} />
                          <span>
                            Last active {formatDistanceToNow(new Date(session.lastActive), { addSuffix: true })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {!session.isCurrentSession && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLogoutSession(session.id)}
                    >
                      <SignOut size={16} className="mr-1.5" />
                      Log Out
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        
        {sessions.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No active sessions</p>
            </CardContent>
          </Card>
        )}
      </div>
      
      <Dialog open={showLogoutAllDialog} onOpenChange={setShowLogoutAllDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Warning size={24} className="text-destructive" />
              Log Out All Devices?
            </DialogTitle>
            <DialogDescription>
              This will log you out of all devices except this one. You'll need to sign in again on those devices.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLogoutAllDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleLogoutAll}>
              Log Out All
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
