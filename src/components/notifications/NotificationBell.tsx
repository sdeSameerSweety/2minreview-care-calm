import { useState } from 'react'
import { useNotifications, generateMockNotifications } from '@/lib/notifications'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Bell, Heart, ChatCircle, At, Users, Sparkle, Info, Check } from '@phosphor-icons/react'
import { formatDistanceToNow } from 'date-fns'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export function NotificationBell() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, getFilteredNotifications } = useNotifications()
  const [filter, setFilter] = useState<'all' | 'mentions' | 'circles' | 'updates'>('all')

  const filteredNotifications = getFilteredNotifications(filter)

  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart size={16} weight="fill" className="text-destructive" />
      case 'comment':
        return <ChatCircle size={16} weight="fill" className="text-primary" />
      case 'mention':
        return <At size={16} weight="bold" className="text-secondary" />
      case 'circle':
        return <Users size={16} weight="fill" className="text-success" />
      case 'ai':
        return <Sparkle size={16} weight="fill" className="text-accent" />
      default:
        return <Info size={16} weight="fill" className="text-muted-foreground" />
    }
  }

  const handleNotificationClick = (id: string) => {
    markAsRead(id)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} />
          {unreadCount > 0 && (
            <>
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </Badge>
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[380px] p-0" align="end">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={markAllAsRead}
              className="h-8 text-xs"
            >
              <Check size={14} className="mr-1" />
              Mark all read
            </Button>
          )}
        </div>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="w-full">
          <TabsList className="w-full grid grid-cols-4 rounded-none border-b">
            <TabsTrigger value="all" className="rounded-none">All</TabsTrigger>
            <TabsTrigger value="mentions" className="rounded-none">Mentions</TabsTrigger>
            <TabsTrigger value="circles" className="rounded-none">Circles</TabsTrigger>
            <TabsTrigger value="updates" className="rounded-none">Updates</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[400px]">
            <TabsContent value={filter} className="m-0">
              {filteredNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Bell size={48} className="text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">No notifications</p>
                </div>
              ) : (
                <div>
                  {filteredNotifications.map((notification, index) => (
                    <div key={notification.id}>
                      <button
                        onClick={() => handleNotificationClick(notification.id)}
                        className={`w-full p-4 flex items-start gap-3 hover:bg-muted/50 transition-colors text-left ${
                          !notification.read ? 'bg-primary/5' : ''
                        }`}
                      >
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarFallback className="text-xs">
                            {getIcon(notification.type)}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium mb-0.5">{notification.title}</p>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                          </p>
                        </div>

                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1" />
                        )}
                      </button>
                      {index < filteredNotifications.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </ScrollArea>
        </Tabs>

        <div className="p-2 border-t">
          <Button variant="ghost" className="w-full" size="sm">
            View All Notifications
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
