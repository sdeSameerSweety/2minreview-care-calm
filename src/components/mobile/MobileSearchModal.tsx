import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { MagnifyingGlass, X, Clock, TrendUp, Microphone } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useKV } from '@github/spark/hooks'

interface MobileSearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSearch: (query: string) => void
}

export function MobileSearchModal({ open, onOpenChange, onSearch }: MobileSearchModalProps) {
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useKV<string[]>('recent-searches', [])
  
  const trendingSearches = [
    'IIT Delhi Reviews',
    'MBA Colleges',
    'Software Engineering',
    'CAT Preparation',
    'Startup Funding'
  ]

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return
    
    setRecentSearches((current) => {
      const updated = [searchQuery, ...(current || []).filter(s => s !== searchQuery)]
      return updated.slice(0, 10)
    })
    
    onSearch(searchQuery)
    onOpenChange(false)
    setQuery('')
  }

  const handleClearRecent = () => {
    setRecentSearches(() => [])
  }

  const handleRemoveRecent = (item: string) => {
    setRecentSearches((current) => (current || []).filter(s => s !== item))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 gap-0 max-w-full h-full md:h-auto md:max-w-2xl">
        <DialogHeader className="p-4 pb-2 border-b">
          <div className="flex items-center gap-2">
            <MagnifyingGlass className="w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search colleges, reviews, people..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              autoFocus
            />
            <Button
              variant="ghost"
              size="sm"
              className="flex-shrink-0"
              onClick={() => handleSearch(query)}
            >
              <Microphone className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>

        <ScrollArea className="flex-1 max-h-[70vh]">
          <div className="p-4 space-y-6">
            {(recentSearches && recentSearches.length > 0) && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <DialogTitle className="text-sm font-semibold">
                      Recent Searches
                    </DialogTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearRecent}
                    className="h-auto py-1 text-xs"
                  >
                    Clear All
                  </Button>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between group hover:bg-muted rounded-lg px-3 py-2 transition-colors"
                    >
                      <button
                        onClick={() => handleSearch(item)}
                        className="flex-1 text-left text-sm"
                      >
                        {item}
                      </button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveRecent(item)}
                        className="opacity-0 group-hover:opacity-100 h-auto p-1"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendUp className="w-4 h-4 text-muted-foreground" />
                <DialogTitle className="text-sm font-semibold">
                  Trending Searches
                </DialogTitle>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((item, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="cursor-pointer hover:bg-secondary/80 px-3 py-1.5"
                    onClick={() => handleSearch(item)}
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <DialogTitle className="text-sm font-semibold mb-3">
                Quick Filters
              </DialogTitle>
              <div className="grid grid-cols-2 gap-2">
                {['Colleges', 'Reviews', 'Courses', 'People'].map((filter) => (
                  <Button
                    key={filter}
                    variant="outline"
                    onClick={() => handleSearch(filter.toLowerCase())}
                    className="justify-start"
                  >
                    {filter}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
