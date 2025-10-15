import { Clock, TrendUp, MagnifyingGlass } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { getSearchSuggestions, getTrendingSearches, type SearchSuggestion } from '@/lib/search'
import { useEffect, useState } from 'react'

interface SearchSuggestionsProps {
  query: string
  recentSearches: string[]
  onSuggestionClick: (suggestion: string) => void
  onClose: () => void
}

export default function SearchSuggestions({
  query,
  recentSearches,
  onSuggestionClick,
  onClose
}: SearchSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([])

  useEffect(() => {
    const loadSuggestions = async () => {
      const results = getSearchSuggestions(query, recentSearches)
      setSuggestions(results)
    }
    loadSuggestions()
  }, [query, recentSearches])

  const trending = getTrendingSearches()

  if (!query && recentSearches.length === 0 && trending.length === 0) {
    return null
  }

  return (
    <Card className="absolute top-full mt-2 w-full z-50 p-4 shadow-lg max-h-[500px] overflow-y-auto">
      {!query && recentSearches.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-3">
            <Clock size={16} />
            Recent Searches
          </div>
          <div className="space-y-1">
            {recentSearches.slice(0, 5).map((search, idx) => (
              <button
                key={idx}
                onClick={() => onSuggestionClick(search)}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors text-sm"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}

      {!query && recentSearches.length > 0 && <Separator className="my-4" />}

      {!query && trending.length > 0 && (
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-3">
            <TrendUp size={16} />
            Trending Searches
          </div>
          <div className="space-y-1">
            {trending.slice(0, 5).map((item, idx) => (
              <button
                key={idx}
                onClick={() => onSuggestionClick(item.text)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-muted transition-colors text-sm group"
              >
                <span>{item.text}</span>
                {item.count && (
                  <Badge variant="secondary" className="text-xs">
                    {item.count}+
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {query && suggestions.length > 0 && (
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-3">
            <MagnifyingGlass size={16} />
            Suggestions
          </div>
          <div className="space-y-1">
            {suggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => onSuggestionClick(suggestion.text)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-muted transition-colors text-sm group"
              >
                <span>
                  {suggestion.type === 'recent' && <Clock size={14} className="inline mr-2 text-muted-foreground" />}
                  {suggestion.type === 'trending' && <TrendUp size={14} className="inline mr-2 text-secondary" />}
                  {suggestion.text}
                </span>
                {suggestion.count && (
                  <Badge variant="secondary" className="text-xs">
                    {suggestion.count}+
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {query && suggestions.length === 0 && (
        <div className="text-center text-sm text-muted-foreground py-8">
          No suggestions found
        </div>
      )}
    </Card>
  )
}
