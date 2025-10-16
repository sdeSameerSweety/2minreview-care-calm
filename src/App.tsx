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
import { NotFoundPage } from './components/error/NotFoundPage'
import { OfflinePage } from './components/error/OfflinePage'
import { SkipToContent } from './components/accessibility/SkipToContent'
import { PerformanceMonitor } from './components/performance/PerformanceMonitor'
import { Language } from './lib/translations'
import { useAuth } from './lib/auth'
import { useSEO, getOrganizationSchema, addStructuredData } from './lib/seo'
import { Toaster } from 'sonner'
import { generateMockNotifications, Notification } from './lib/notifications'

type View = 'home' | 'reviews' | 'auth' | 'dashboard' | 'pricing' | 'search' | 'discovery' | 'browse-colleges' | 'college-detail' | 'compare-colleges' | 'mobile-demo' | 'privacy-policy' | 'security' | '404' | 'offline'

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

  useSEO({
    title: '2minreview - India\'s Most Trusted Career Transformation Platform',
    description: 'Transform your career with authentic reviews, AI-powered guidance, and a supportive community.',
    url: 'https://2minreview.in',
    locale: language === 'hi' ? 'hi_IN' : 'en_IN',
  })

  useEffect(() => {
    addStructuredData(getOrganizationSchema())
  }, [])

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

  if (view === '404') {
    return (
      <>
        <SkipToContent />
        <NotFoundPage 
          onNavigateHome={() => setView('home')}
          onSearch={handleSearch}
        />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'offline') {
    return (
      <>
        <SkipToContent />
        <OfflinePage onRetry={() => window.location.reload()} />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'auth' && !isAuthenticated) {
    return (
      <>
        <SkipToContent />
        <AuthContainer onAuthComplete={handleAuthComplete} />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (isAuthenticated || view === 'dashboard') {
    return (
      <>
        <SkipToContent />
        <Dashboard />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'reviews') {
    return (
      <>
        <SkipToContent />
        <ReviewsBrowser />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'pricing') {
    return (
      <>
        <SkipToContent />
        <PricingContainer onBack={() => setView('home')} />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'search' && viewParams.searchQuery) {
    return (
      <>
        <SkipToContent />
        <SearchResultsPage 
          query={viewParams.searchQuery} 
          onBack={() => setView('home')}
        />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'discovery') {
    return (
      <>
        <SkipToContent />
        <DiscoveryHomepage onNavigate={handleNavigate} />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'browse-colleges') {
    return (
      <>
        <SkipToContent />
        <BrowseColleges
          onBack={() => setView('discovery')}
          onCollegeClick={(id) => handleNavigate('college-detail', { collegeId: id })}
          onCompare={(ids) => handleNavigate('compare-colleges', { compareIds: ids })}
        />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'college-detail' && viewParams.collegeId) {
    return (
      <>
        <SkipToContent />
        <CollegeDetailPage
          collegeId={viewParams.collegeId}
          onBack={() => setView('browse-colleges')}
        />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'compare-colleges' && viewParams.compareIds) {
    return (
      <>
        <SkipToContent />
        <CompareColleges
          collegeIds={viewParams.compareIds}
          onBack={() => setView('browse-colleges')}
        />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (view === 'mobile-demo') {
    return (
      <>
        <SkipToContent />
        <MobileFeaturesDemo />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }
  
  if (view === 'privacy-policy') {
    return (
      <>
        <SkipToContent />
        <PrivacyPolicyPage onBack={() => setView('home')} />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }
  
  if (view === 'security') {
    return (
      <>
        <SkipToContent />
        <SecurityPage onBack={() => setView('home')} />
        <PerformanceMonitor />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  return (
    <>
      <SkipToContent />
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
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <HeroSection language={currentLang} onSignUpClick={() => handleNavClick('auth')} />
          <ValueProposition language={currentLang} />
          <SocialProof language={currentLang} />
        </main>
        <Footer language={currentLang} />
      </div>
      <ConsentBanner />
      <PerformanceMonitor />
      <Toaster position="top-center" richColors />
    </>
  )
}

export default App