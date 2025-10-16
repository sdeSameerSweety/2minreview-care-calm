import { useState } from 'react'
import { useNotifications, generateMockNotifications } from '@/lib/notifications'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  Bell, 
  Heart, 
  ChatCircle, 
  At, 
  Users, 
  Sparkle, 
  Info,
  Trash,
  Check,
  X
} from '@phosphor-icons/react'
import { formatDistanceToNow } from 'date-fns'

export function NotificationCenter() {
  const { 
    notifications, 
    unreadCount, 
    markAsRead, 
    markAllAsRead, 
    deleteNotification,
    getFilteredNotifications 
  } = useNotifications()
  
  const [filter, setFilter] = useState<'all' | 'mentions' | 'circles' | 'updates'>('all')
  const [showUnreadOnly, setShowUnreadOnly] = useState(false)

  let filteredNotifications = getFilteredNotifications(filter)
  
  if (showUnreadOnly) {
    filteredNotifications = filteredNotifications.filter(n => !n.read)
  }

  const groupedNotifications = groupByDate(filteredNotifications)

  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart size={20} weight="fill" className="text-destructive" />
      case 'comment':
        return <ChatCircle size={20} weight="fill" className="text-primary" />
      case 'mention':
        return <At size={20} weight="bold" className="text-secondary" />
      case 'circle':
        return <Users size={20} weight="fill" className="text-success" />
      case 'ai':
        return <Sparkle size={20} weight="fill" className="text-accent" />
      default:
        return <Info size={20} weight="fill" className="text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Switch 
              id="unread-only" 
              checked={showUnreadOnly}
              onCheckedChange={setShowUnreadOnly}
            />
            <Label htmlFor="unread-only" className="cursor-pointer">Unread only</Label>
          </div>
          
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline" size="sm">
              <Check size={16} className="mr-2" />
              Mark all read
            </Button>
          )}
        </div>
      </div>

      <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
        <TabsList>
          <TabsTrigger value="all">
            All
            {filter === 'all' && unreadCount > 0 && (
              <Badge variant="secondary" className="ml-2 h-5 px-1.5">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="mentions">Mentions</TabsTrigger>
          <TabsTrigger value="circles">Circles</TabsTrigger>
          <TabsTrigger value="updates">Updates</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="space-y-4 mt-6">
          {Object.keys(groupedNotifications).length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Bell size={64} className="text-muted-foreground mb-4" />
                <h3 className="font-semibold text-lg mb-2">No notifications</h3>
                <p className="text-sm text-muted-foreground">
                  {showUnreadOnly 
                    ? "You've read all your notifications" 
                    : "You don't have any notifications yet"}
                </p>
              </CardContent>
            </Card>
          ) : (
            Object.entries(groupedNotifications).map(([dateGroup, notifs]) => (
              <div key={dateGroup} className="space-y-2">
                <h3 className="text-sm font-semibold text-muted-foreground px-2">{dateGroup}</h3>
                <Card>
                  <CardContent className="p-0">
                    {notifs.map((notification, index) => (
                      <div key={notification.id}>
                        <div
                          className={`p-4 flex items-start gap-4 ${
                            !notification.read ? 'bg-primary/5' : ''
                          }`}
                        >
                          <Avatar className="h-10 w-10 flex-shrink-0">
                            <AvatarFallback>
                              {getIcon(notification.type)}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p className="text-sm font-medium">{notification.title}</p>
                              {!notification.read && (
                                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2">
                              <p className="text-xs text-muted-foreground">
                                {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                              </p>
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-6 text-xs"
                                  onClick={() => markAsRead(notification.id)}
                                >
                                  Mark read
                                </Button>
                              )}
                            </div>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 flex-shrink-0"
                            onClick={() => deleteNotification(notification.id)}
                          >
                            <Trash size={16} />
                          </Button>
                        </div>
                        {index < notifs.length - 1 && <Separator />}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function groupByDate(notifications: any[]) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const weekAgo = new Date(today)
  weekAgo.setDate(weekAgo.getDate() - 7)

  const groups: Record<string, any[]> = {
    'Today': [],
    'Yesterday': [],
    'This Week': [],
    'Older': []
  }

  notifications.forEach(notif => {
    const notifDate = new Date(notif.timestamp)
    const notifDay = new Date(notifDate.getFullYear(), notifDate.getMonth(), notifDate.getDate())

    if (notifDay.getTime() === today.getTime()) {
      groups['Today'].push(notif)
    } else if (notifDay.getTime() === yesterday.getTime()) {
      groups['Yesterday'].push(notif)
    } else if (notifDate > weekAgo) {
      groups['This Week'].push(notif)
    } else {
      groups['Older'].push(notif)
    }
  })

  return Object.fromEntries(
    Object.entries(groups).filter(([_, notifs]) => notifs.length > 0)
  )
}
