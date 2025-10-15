import { useEffect, useState } from 'react'
import { useIsMobile } from '@/hooks/use-mobile'
import { useOnlineStatus } from '@/hooks/use-online-status'
import { MobileBottomNav } from './MobileBottomNav'
import { MobileTopBar } from './MobileTopBar'
import { MobileMenu } from './MobileMenu'
import { OfflineIndicator } from './OfflineIndicator'
import { PWAInstallBanner } from './PWAInstallBanner'
import { cn } from '@/lib/utils'

interface MobileLayoutProps {
  children: React.ReactNode
  activeTab?: string
  onTabChange?: (tab: string) => void
  user?: {
    name: string
    email: string
    avatar?: string
  }
  onSettingsClick?: () => void
  onHelpClick?: () => void
  onLogoutClick?: () => void
  onNotificationClick?: () => void
  notificationCount?: number
  hideMobileNav?: boolean
}

export function MobileLayout({
  children,
  activeTab = 'home',
  onTabChange,
  user,
  onSettingsClick = () => {},
  onHelpClick = () => {},
  onLogoutClick = () => {},
  onNotificationClick = () => {},
  notificationCount = 0,
  hideMobileNav = false
}: MobileLayoutProps) {
  const isMobile = useIsMobile()
  const isOnline = useOnlineStatus()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const setVh = () => {
      const vh = window.innerHeight * 0.01
      document.documentElement.style.setProperty('--vh', `${vh}px`)
    }

    setVh()
    window.addEventListener('resize', setVh)
    return () => window.removeEventListener('resize', setVh)
  }, [])

  const handleTabChange = (tab: string) => {
    if (tab === 'profile') {
      setMenuOpen(true)
    } else if (onTabChange) {
      onTabChange(tab)
    }
  }

  if (!isMobile) {
    return <>{children}</>
  }

  return (
    <div className="flex flex-col mobile-vh overflow-hidden">
      <OfflineIndicator isOnline={isOnline} />
      
      {!hideMobileNav && (
        <MobileTopBar
          notificationCount={notificationCount}
          onNotificationClick={onNotificationClick}
        />
      )}

      <main className={cn(
        "flex-1 overflow-auto",
        !hideMobileNav && "pb-16"
      )}>
        {children}
      </main>

      {!hideMobileNav && (
        <>
          <MobileBottomNav
            activeTab={activeTab}
            onTabChange={handleTabChange}
            notificationCount={notificationCount}
          />

          <MobileMenu
            open={menuOpen}
            onOpenChange={setMenuOpen}
            user={user}
            onSettingsClick={onSettingsClick}
            onHelpClick={onHelpClick}
            onLogoutClick={onLogoutClick}
          />
        </>
      )}

      <PWAInstallBanner />
    </div>
  )
}
