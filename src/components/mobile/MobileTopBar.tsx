import { Bell } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'

interface MobileTopBarProps {
  notificationCount?: number
  onNotificationClick: () => void
}

export function MobileTopBar({ notificationCount = 0, onNotificationClick }: MobileTopBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border md:hidden safe-area-top">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">2m</span>
          </div>
          <span className="font-bold text-lg">2minreview</span>
        </div>
        
        <button
          onClick={onNotificationClick}
          className="relative p-2 hover:bg-muted rounded-full transition-colors active:scale-95 touch-manipulation"
          aria-label="Notifications"
        >
          <Bell weight="regular" className="w-6 h-6" />
          {notificationCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-[10px]"
            >
              {notificationCount > 9 ? '9+' : notificationCount}
            </Badge>
          )}
        </button>
      </div>
    </header>
  )
}
