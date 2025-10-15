import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Gear, Question, SignOut, User } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'

interface MobileMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  user?: {
    name: string
    email: string
    avatar?: string
  }
  onSettingsClick: () => void
  onHelpClick: () => void
  onLogoutClick: () => void
}

export function MobileMenu({ 
  open, 
  onOpenChange, 
  user,
  onSettingsClick,
  onHelpClick,
  onLogoutClick
}: MobileMenuProps) {
  const menuItems = [
    { label: 'Settings', icon: Gear, onClick: onSettingsClick },
    { label: 'Help & Support', icon: Question, onClick: onHelpClick },
    { label: 'Logout', icon: SignOut, onClick: onLogoutClick, danger: true }
  ]

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-[280px] p-0">
        <SheetHeader className="p-6 pb-4 space-y-0">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {user?.name?.charAt(0).toUpperCase() || <User weight="fill" />}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <SheetTitle className="text-base font-semibold truncate">
                {user?.name || 'Guest User'}
              </SheetTitle>
              <p className="text-sm text-muted-foreground truncate">
                {user?.email || 'guest@2minreview.com'}
              </p>
            </div>
          </div>
        </SheetHeader>
        
        <Separator />
        
        <nav className="flex flex-col py-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <button
                key={index}
                onClick={() => {
                  item.onClick()
                  onOpenChange(false)
                }}
                className={`flex items-center gap-3 px-6 py-3 hover:bg-muted transition-colors text-left touch-manipulation active:scale-[0.98] ${
                  item.danger ? 'text-destructive' : ''
                }`}
              >
                <Icon weight="regular" className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
