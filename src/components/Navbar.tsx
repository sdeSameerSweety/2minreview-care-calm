import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { 
  House, 
  Star, 
  Brain, 
  Users, 
  GraduationCap, 
  CurrencyDollar,
  List,
  SignIn,
  UserPlus,
  Compass,
} from '@phosphor-icons/react'
import { Language, translations } from '@/lib/translations'
import GlobalSearchBar from './search-components/GlobalSearchBar'

interface NavbarProps {
  language: Language
  onLanguageToggle: () => void
  onSignInClick?: () => void
  onReviewsClick?: () => void
  onPricingClick?: () => void
  onDiscoveryClick?: () => void
  onSearch?: (query: string) => void
}

export function Navbar({ language, onLanguageToggle, onSignInClick, onReviewsClick, onPricingClick, onDiscoveryClick, onSearch }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const t = translations[language]

  const menuItems = [
    { label: t.nav.home, icon: House, onClick: undefined },
    { label: 'Discover', icon: Compass, onClick: onDiscoveryClick },
    { label: t.nav.reviews, icon: Star, onClick: onReviewsClick },
    { label: t.nav.aiGuidance, icon: Brain, onClick: undefined },
    { label: t.nav.community, icon: Users, onClick: undefined },
    { label: t.nav.training, icon: GraduationCap, onClick: undefined },
    { label: t.nav.pricing, icon: CurrencyDollar, onClick: onPricingClick },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-foreground">2min</span>
              <span className="text-2xl font-bold text-secondary">review</span>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 max-w-2xl mx-6">
            {onSearch && <GlobalSearchBar onSearch={onSearch} />}
          </div>

          <div className="hidden md:flex items-center gap-6">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-200"
              >
                <item.icon size={18} weight="regular" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onLanguageToggle}
              className="hidden sm:flex font-semibold"
            >
              {language === 'en' ? 'हिंदी' : 'English'}
            </Button>

            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={onSignInClick}>
                <SignIn size={18} weight="regular" className="mr-2" />
                {t.nav.signIn}
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-primary to-primary/80 hover:opacity-90" onClick={onSignInClick}>
                <UserPlus size={18} weight="regular" className="mr-2" />
                {t.nav.signUp}
              </Button>
            </div>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <List size={24} weight="regular" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[320px]">
                <div className="flex flex-col gap-4 mt-8">
                  <div className="flex items-center gap-1 mb-4">
                    <span className="text-2xl font-bold text-foreground">2min</span>
                    <span className="text-2xl font-bold text-secondary">review</span>
                  </div>

                  {menuItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        setIsOpen(false)
                        item.onClick?.()
                      }}
                      className="flex items-center gap-3 text-base font-medium text-foreground/80 hover:text-primary transition-colors duration-200 py-2"
                    >
                      <item.icon size={20} weight="regular" />
                      {item.label}
                    </button>
                  ))}

                  <div className="border-t border-border mt-4 pt-4 space-y-2">
                    <Button variant="outline" className="w-full justify-start" onClick={() => {
                      setIsOpen(false)
                      onSignInClick?.()
                    }}>
                      <SignIn size={18} weight="regular" className="mr-2" />
                      {t.nav.signIn}
                    </Button>
                    <Button className="w-full justify-start bg-gradient-to-r from-primary to-primary/80" onClick={() => {
                      setIsOpen(false)
                      onSignInClick?.()
                    }}>
                      <UserPlus size={18} weight="regular" className="mr-2" />
                      {t.nav.signUp}
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start sm:hidden"
                      onClick={onLanguageToggle}
                    >
                      {language === 'en' ? 'Switch to हिंदी' : 'Switch to English'}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
