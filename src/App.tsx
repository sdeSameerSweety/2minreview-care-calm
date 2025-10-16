import { useState, useEffect } from 'react'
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
import { SearchResultsPage, DiscoveryHomepage, BrowseColleges, CollegeDetailPage, CompareColleges } from './components/search-components'
import { MobileFeaturesDemo } from './components/MobileFeaturesDemo'
import { ConsentBanner } from './components/compliance/ConsentBanner'
import { PrivacyPolicyPage } from './components/compliance/PrivacyPolicyPage'
import { SecurityPage } from './components/compliance/SecurityPage'
import { Language } from './lib/translations'
import { useAuth } from './lib/auth'
import { Toaster } from 'sonner'
import { generateMockNotifications, Notification } from './lib/notifications'

type View = 'home' | 'reviews' | 'auth' | 'dashboard' | 'pricing' | 'search' | 'discovery' | 'browse-colleges' | 'college-detail' | 'compare-colleges' | 'mobile-demo' | 'privacy-policy' | 'security'

interface ViewParams {
  searchQuery?: string
  collegeId?: string
  compareIds?: string[]
}

function App() {
  const [language, setLanguage] = useKV<Language>('language', 'en')
  const [view, setView] = useState<View>('home')
  const [viewParams, setViewParams] = useState<ViewParams>({})
  const { isAuthenticated } = useAuth()
  const [notifications, setNotifications] = useKV<Notification[]>('user_notifications', [])

  useEffect(() => {
    if (isAuthenticated && (!notifications || notifications.length === 0)) {
      setNotifications(generateMockNotifications())
    }
  }, [isAuthenticated])

  const toggleLanguage = () => {
    setLanguage((current) => current === 'en' ? 'hi' : 'en')
  }

  const currentLang = language || 'en'

  const handleAuthComplete = () => {
    setView('dashboard')
  }

  const handleNavClick = (navView: View, params?: ViewParams) => {
    if (navView === 'dashboard' && !isAuthenticated) {
      setView('auth')
    } else {
      setView(navView)
      if (params) setViewParams(params)
    }
  }

  const handleSearch = (query: string) => {
    setView('search')
    setViewParams({ searchQuery: query })
  }

  const handleNavigate = (targetView: string, params?: any) => {
    setView(targetView as View)
    setViewParams(params || {})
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

  if (view === 'search' && viewParams.searchQuery) {
    return (
      <>
        <SearchResultsPage 
          query={viewParams.searchQuery} 
          onBack={() => setView('home')}
        />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'discovery') {
    return (
      <>
        <DiscoveryHomepage onNavigate={handleNavigate} />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'browse-colleges') {
    return (
      <>
        <BrowseColleges
          onBack={() => setView('discovery')}
          onCollegeClick={(id) => handleNavigate('college-detail', { collegeId: id })}
          onCompare={(ids) => handleNavigate('compare-colleges', { compareIds: ids })}
        />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'college-detail' && viewParams.collegeId) {
    return (
      <>
        <CollegeDetailPage
          collegeId={viewParams.collegeId}
          onBack={() => setView('browse-colleges')}
        />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'compare-colleges' && viewParams.compareIds) {
    return (
      <>
        <CompareColleges
          collegeIds={viewParams.compareIds}
          onBack={() => setView('browse-colleges')}
        />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'mobile-demo') {
    return (
      <>
        <MobileFeaturesDemo />
        <Toaster position="top-center" richColors />
      </>
    )
  }
  
  if (view === 'privacy-policy') {
    return (
      <>
        <PrivacyPolicyPage onBack={() => setView('home')} />
        <Toaster position="top-center" richColors />
      </>
    )
  }
  
  if (view === 'security') {
    return (
      <>
        <SecurityPage onBack={() => setView('home')} />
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
          onDiscoveryClick={() => handleNavClick('discovery')}
          onSearch={handleSearch}
        />
        <main className="flex-1">
          <HeroSection language={currentLang} onSignUpClick={() => handleNavClick('auth')} />
          <ValueProposition language={currentLang} />
          <SocialProof language={currentLang} />
        </main>
        <Footer language={currentLang} />
      </div>
      <ConsentBanner />
      <Toaster position="top-center" richColors />
    </>
  )
}

export default App