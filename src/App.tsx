import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ValueProposition } from './components/ValueProposition'
import { SocialProof } from './components/SocialProof'
import { Footer } from './components/Footer'
import { AuthContainer } from './components/auth/AuthContainer'
import { Dashboard } from './components/Dashboard'
import { ReviewsBrowser } from './components/ReviewsBrowser'
import { PricingContainer } from './components/pricing/PricingContainer'
import { Language } from './lib/translations'
import { useAuth } from './lib/auth'
import { Toaster } from 'sonner'

type View = 'home' | 'reviews' | 'auth' | 'dashboard' | 'pricing'

function App() {
  const [language, setLanguage] = useKV<Language>('language', 'en')
  const [view, setView] = useState<View>('home')
  const { isAuthenticated } = useAuth()

  const toggleLanguage = () => {
    setLanguage((current) => current === 'en' ? 'hi' : 'en')
  }

  const currentLang = language || 'en'

  const handleAuthComplete = () => {
    setView('dashboard')
  }

  const handleNavClick = (navView: View) => {
    if (navView === 'dashboard' && !isAuthenticated) {
      setView('auth')
    } else {
      setView(navView)
    }
  }

  if (view === 'auth' && !isAuthenticated) {
    return (
      <>
        <AuthContainer onAuthComplete={handleAuthComplete} />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (isAuthenticated || view === 'dashboard') {
    return (
      <>
        <Dashboard />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'reviews') {
    return (
      <>
        <ReviewsBrowser />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'pricing') {
    return (
      <>
        <PricingContainer onBack={() => setView('home')} />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navbar 
          language={currentLang} 
          onLanguageToggle={toggleLanguage}
          onSignInClick={() => handleNavClick('auth')}
          onReviewsClick={() => handleNavClick('reviews')}
          onPricingClick={() => handleNavClick('pricing')}
        />
        <main className="flex-1">
          <HeroSection language={currentLang} onSignUpClick={() => handleNavClick('auth')} />
          <ValueProposition language={currentLang} />
          <SocialProof language={currentLang} />
        </main>
        <Footer language={currentLang} />
      </div>
      <Toaster position="top-center" richColors />
    </>
  )
}

export default App