import { useKV } from '@github/spark/hooks'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ValueProposition } from './components/ValueProposition'
import { SocialProof } from './components/SocialProof'
import { Footer } from './components/Footer'
import { Language } from './lib/translations'

function App() {
  const [language, setLanguage] = useKV<Language>('language', 'en')

  const toggleLanguage = () => {
    setLanguage((current) => current === 'en' ? 'hi' : 'en')
  }

  const currentLang = language || 'en'

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar language={currentLang} onLanguageToggle={toggleLanguage} />
      <main className="flex-1">
        <HeroSection language={currentLang} />
        <ValueProposition language={currentLang} />
        <SocialProof language={currentLang} />
      </main>
      <Footer language={currentLang} />
    </div>
  )
}

export default App