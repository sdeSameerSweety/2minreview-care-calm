import { useState, useEffect, useRef } from 'react'
import { MagnifyingGlass, Microphone, X, FunnelSimple } from '@phosphor-icons/react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import SearchSuggestions from './SearchSuggestions'
import { getRecentSearches, saveRecentSearch } from '@/lib/search'

interface GlobalSearchBarProps {
  onSearch: (query: string) => void
  onAdvancedSearch?: () => void
  placeholder?: string
  autoFocus?: boolean
  className?: string
}

export default function GlobalSearchBar({
  onSearch,
  onAdvancedSearch,
  placeholder = 'Search reviews, colleges, courses, people...',
  autoFocus = false,
  className = ''
}: GlobalSearchBarProps) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadRecentSearches()

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const loadRecentSearches = async () => {
    const recent = await getRecentSearches()
    setRecentSearches(recent)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      await saveRecentSearch(query.trim())
      onSearch(query.trim())
      setShowSuggestions(false)
      await loadRecentSearches()
    }
  }

  const handleSuggestionClick = async (suggestion: string) => {
    setQuery(suggestion)
    await saveRecentSearch(suggestion)
    onSearch(suggestion)
    setShowSuggestions(false)
    await loadRecentSearches()
  }

  const handleClear = () => {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              placeholder={placeholder}
              autoFocus={autoFocus}
              className="pl-10 pr-20 h-11 text-base"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {query && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  className="h-7 w-7 p-0"
                >
                  <X size={16} />
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0"
                title="Voice search"
              >
                <Microphone size={18} />
              </Button>
            </div>
          </div>

          {onAdvancedSearch && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onAdvancedSearch}
              className="gap-2"
            >
              <FunnelSimple size={16} />
              Advanced
            </Button>
          )}
        </div>

        <div className="absolute right-24 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hidden md:block">
          <kbd className="px-2 py-1 bg-muted rounded border">⌘K</kbd>
        </div>
      </form>

      {showSuggestions && (
        <SearchSuggestions
          query={query}
          recentSearches={recentSearches}
          onSuggestionClick={handleSuggestionClick}
          onClose={() => setShowSuggestions(false)}
        />
      )}
    </div>
  )
}
