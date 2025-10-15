import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ValueProposition } from './components/ValueProposition'
import { SocialProof } from './components/SocialProof'
import { Footer } from './components/Footer'
import { AuthContainer } from './components/auth/AuthContainer'
import { Dashboard } from './components/Dashboard'
import { Language } from './lib/translations'
import { useAuth } from './lib/auth'
import { Toaster } from 'sonner'

function App() {
  const [language, setLanguage] = useKV<Language>('language', 'en')
  const [showAuth, setShowAuth] = useState(false)
  const { isAuthenticated } = useAuth()

  const toggleLanguage = () => {
    setLanguage((current) => current === 'en' ? 'hi' : 'en')
  }

  const currentLang = language || 'en'

  const handleAuthComplete = () => {
    setShowAuth(false)
  }

  if (showAuth && !isAuthenticated) {
    return (
      <>
        <AuthContainer onAuthComplete={handleAuthComplete} />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  if (isAuthenticated) {
    return (
      <>
        <Dashboard />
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
          onSignInClick={() => setShowAuth(true)}
        />
        <main className="flex-1">
          <HeroSection language={currentLang} onSignUpClick={() => setShowAuth(true)} />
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