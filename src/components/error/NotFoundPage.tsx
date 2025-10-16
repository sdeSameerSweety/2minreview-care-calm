import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MagnifyingGlass, House, Sparkle, ArrowLeft } from '@phosphor-icons/react'
import { useState } from 'react'

interface NotFoundPageProps {
  onNavigateHome?: () => void
  onSearch?: (query: string) => void
}

export function NotFoundPage({ onNavigateHome, onSearch }: NotFoundPageProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim() && onSearch) {
      onSearch(searchQuery.trim())
    }
  }

  const popularPages = [
    { icon: House, label: 'Home', path: '/' },
    { icon: Sparkle, label: 'AI Assistant', path: '/ai' },
    { icon: MagnifyingGlass, label: 'Browse Colleges', path: '/discover' },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-muted/20 to-background">
      <Card className="max-w-2xl w-full p-8 md:p-12 text-center space-y-8">
        <div className="space-y-4">
          <div className="text-8xl font-bold text-primary">404</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Oops! Page not found
          </h1>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's help you find what you need.
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-3">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Search for colleges, reviews, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
              aria-label="Search"
            />
            <Button type="submit" disabled={!searchQuery.trim()}>
              <MagnifyingGlass className="w-5 h-5" />
              <span className="sr-only">Search</span>
            </Button>
          </div>
        </form>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground font-medium">Or visit these popular pages:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {popularPages.map((page) => (
              <Button
                key={page.label}
                variant="outline"
                onClick={() => onNavigateHome?.()}
                className="gap-2"
              >
                <page.icon className="w-4 h-4" />
                {page.label}
              </Button>
            ))}
          </div>
        </div>

        <Button onClick={onNavigateHome} size="lg" className="gap-2">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Button>
      </Card>
    </div>
  )
}
