import { useKV } from '@github/spark/hooks'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { 
  House, 
  Star, 
  Brain, 
  Users, 
  BookmarkSimple, 
  Gear, 
  Crown,
  Sparkle,
  ShieldCheck,
  GraduationCap,
  CreditCard,
  ChartBar,
  Bell
} from '@phosphor-icons/react'

type DashboardView = 'home' | 'reviews' | 'ai-assistant' | 'circles' | 'saved' | 'settings' | 'profile' | 'moderation' | 'training' | 'subscription' | 'analytics' | 'notifications' | 'admin'

interface DashboardSidebarProps {
  onNavigate?: () => void
}

export function DashboardSidebar({ onNavigate }: DashboardSidebarProps) {
  const [currentView, setCurrentView] = useKV<DashboardView>('dashboard_view', 'home')
  const [userTier] = useKV<'free' | 'premium'>('user_tier', 'free')
  const [isAdmin] = useKV<boolean>('is_admin', false)

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: House },
    { id: 'analytics', label: 'My Insights', icon: ChartBar },
    { id: 'reviews', label: 'My Reviews', icon: Star },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Brain },
    { id: 'circles', label: 'My Circles', icon: Users },
    { id: 'training', label: 'Training Program', icon: GraduationCap },
    { id: 'saved', label: 'Saved Content', icon: BookmarkSimple },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Gear },
  ]

  const adminItems = [
    { id: 'moderation', label: 'Review Moderation', icon: ShieldCheck },
    { id: 'admin', label: 'Admin Panel', icon: Crown },
  ]

  const handleNavigate = (view: DashboardView) => {
    setCurrentView(view)
    onNavigate?.()
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Sparkle size={24} weight="duotone" className="text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-lg">2minreview</h2>
            <p className="text-xs text-muted-foreground">Career Hub</p>
          </div>
        </div>
      </div>

      <Separator />

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          
          return (
            <Button
              key={item.id}
              variant={isActive ? 'secondary' : 'ghost'}
              className={cn(
                'w-full justify-start gap-3',
                isActive && 'bg-primary/10 text-primary hover:bg-primary/15'
              )}
              onClick={() => handleNavigate(item.id as DashboardView)}
            >
              <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
              <span>{item.label}</span>
            </Button>
          )
        })}

        {isAdmin && (
          <>
            <Separator className="my-2" />
            <div className="px-3 py-2">
              <p className="text-xs font-semibold text-muted-foreground">Admin</p>
            </div>
            {adminItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={cn(
                    'w-full justify-start gap-3',
                    isActive && 'bg-primary/10 text-primary hover:bg-primary/15'
                  )}
                  onClick={() => handleNavigate(item.id as DashboardView)}
                >
                  <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
                  <span>{item.label}</span>
                </Button>
              )
            })}
          </>
        )}
      </nav>

      <Separator />

      {userTier === 'free' && (
        <div className="p-4">
          <div className="bg-gradient-to-br from-secondary/20 to-accent/20 rounded-lg p-4 border border-secondary/30">
            <div className="flex items-center gap-2 mb-2">
              <Crown size={20} weight="duotone" className="text-secondary" />
              <span className="font-semibold text-sm">Go Premium</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Unlock unlimited AI queries and exclusive content
            </p>
            <Button size="sm" className="w-full" variant="default" onClick={() => handleNavigate('subscription')}>
              Upgrade Now
            </Button>
          </div>
        </div>
      )}

      <div className="p-4 text-xs text-muted-foreground text-center">
        © 2024 2minreview
      </div>
    </div>
  )
}
