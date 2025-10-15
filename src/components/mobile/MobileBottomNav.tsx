import { House, MagnifyingGlass, Sparkle, Users, User } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface MobileBottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
  notificationCount?: number
}

export function MobileBottomNav({ activeTab, onTabChange, notificationCount = 0 }: MobileBottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: House },
    { id: 'discover', label: 'Discover', icon: MagnifyingGlass },
    { id: 'ai', label: 'AI', icon: Sparkle, highlight: true },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'profile', label: 'Profile', icon: User }
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border safe-area-bottom md:hidden">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 min-w-[60px] relative transition-all duration-200",
                "active:scale-95 touch-manipulation",
                isActive && "text-primary",
                !isActive && "text-muted-foreground"
              )}
              aria-label={tab.label}
            >
              <div className="relative">
                <Icon 
                  weight={isActive ? "fill" : "regular"} 
                  className={cn(
                    "w-6 h-6 transition-all duration-200",
                    tab.highlight && !isActive && "text-accent"
                  )} 
                />
                {tab.id === 'community' && notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </div>
              <span className={cn(
                "text-[10px] font-medium transition-all duration-200",
                isActive && "font-semibold"
              )}>
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
