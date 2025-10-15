import { useState } from 'react'
import { ArrowLeft, SlidersHorizontal } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import {
  performSearch,
  highlightText,
  type SearchFilters,
  type SearchResult,
  type SearchEntityType,
  type SearchSortOption
} from '@/lib/search'
import SearchResultCard from './SearchResultCard'
import AdvancedSearchModal from './AdvancedSearchModal'

interface SearchResultsPageProps {
  query: string
  onBack: () => void
}

export default function SearchResultsPage({ query, onBack }: SearchResultsPageProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    type: 'all',
    rating: 'all',
    time: 'any',
    language: 'all',
    verifiedOnly: false
  })
  const [sortBy, setSortBy] = useState<SearchSortOption>('relevance')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const results = performSearch(query, filters, sortBy)

  const groupedResults = {
    colleges: results.filter(r => r.type === 'colleges'),
    reviews: results.filter(r => r.type === 'reviews'),
    people: results.filter(r => r.type === 'people'),
    posts: results.filter(r => r.type === 'posts'),
    courses: results.filter(r => r.type === 'courses')
  }

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-40 bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft size={20} />
            </Button>
            <div className="flex-1">
              <h1 className="text-lg font-semibold">
                Results for <span className="text-primary">"{query}"</span>
              </h1>
              <p className="text-sm text-muted-foreground">{results.length} results found</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-6">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Filters</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAdvanced(true)}
                  className="gap-1"
                >
                  <SlidersHorizontal size={16} />
                  Advanced
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Type</Label>
                  <Tabs
                    value={filters.type}
                    onValueChange={(value) => handleFilterChange('type', value as SearchEntityType)}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
                      <TabsTrigger value="reviews" className="text-xs">Reviews</TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-2 mt-2">
                      <TabsTrigger value="colleges" className="text-xs">Colleges</TabsTrigger>
                      <TabsTrigger value="courses" className="text-xs">Courses</TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-2 mt-2">
                      <TabsTrigger value="people" className="text-xs">People</TabsTrigger>
                      <TabsTrigger value="posts" className="text-xs">Posts</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <Separator />

                <div>
                  <Label className="text-sm font-medium mb-2 block">Rating</Label>
                  <Select value={filters.rating} onValueChange={(value) => handleFilterChange('rating', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Ratings</SelectItem>
                      <SelectItem value="5">5★ Only</SelectItem>
                      <SelectItem value="4+">4★ and above</SelectItem>
                      <SelectItem value="3+">3★ and above</SelectItem>
                      <SelectItem value="2+">2★ and above</SelectItem>
                      <SelectItem value="1+">1★ and above</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Date</Label>
                  <Select value={filters.time} onValueChange={(value) => handleFilterChange('time', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any time</SelectItem>
                      <SelectItem value="week">Past week</SelectItem>
                      <SelectItem value="month">Past month</SelectItem>
                      <SelectItem value="year">Past year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">Language</Label>
                  <Select value={filters.language} onValueChange={(value) => handleFilterChange('language', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Languages</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="hi">Hindi</SelectItem>
                      <SelectItem value="regional">Regional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <Label htmlFor="verified" className="text-sm font-medium">Verified Only</Label>
                  <Switch
                    id="verified"
                    checked={filters.verifiedOnly}
                    onCheckedChange={(checked) => handleFilterChange('verifiedOnly', checked)}
                  />
                </div>
              </div>
            </Card>
          </aside>

          <main className="lg:col-span-3 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Badge variant="secondary">All Types</Badge>
                {filters.verifiedOnly && <Badge>Verified Only</Badge>}
              </div>
              <Select value={sortBy} onValueChange={(value) => setSortBy(value as SearchSortOption)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="most-helpful">Most Helpful</SelectItem>
                  <SelectItem value="highest-rated">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <Card key={i} className="p-6">
                    <Skeleton className="h-6 w-3/4 mb-3" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3" />
                  </Card>
                ))}
              </div>
            ) : results.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No results found</h3>
                <p className="text-muted-foreground mb-4">Try different keywords or adjust your filters</p>
                <Button onClick={() => setFilters({
                  type: 'all',
                  rating: 'all',
                  time: 'any',
                  language: 'all',
                  verifiedOnly: false
                })}>
                  Clear Filters
                </Button>
              </Card>
            ) : (
              <>
                {groupedResults.colleges.length > 0 && (
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold">Colleges ({groupedResults.colleges.length})</h2>
                      {groupedResults.colleges.length > 3 && (
                        <Button variant="link" size="sm">See all {groupedResults.colleges.length} colleges</Button>
                      )}
                    </div>
                    <div className="space-y-4">
                      {groupedResults.colleges.slice(0, 3).map(result => (
                        <SearchResultCard key={result.id} result={result} query={query} />
                      ))}
                    </div>
                  </section>
                )}

                {groupedResults.reviews.length > 0 && (
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold">Reviews ({groupedResults.reviews.length})</h2>
                    </div>
                    <div className="space-y-4">
                      {groupedResults.reviews.map(result => (
                        <SearchResultCard key={result.id} result={result} query={query} />
                      ))}
                    </div>
                  </section>
                )}

                {groupedResults.people.length > 0 && (
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold">People ({groupedResults.people.length})</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {groupedResults.people.map(result => (
                        <SearchResultCard key={result.id} result={result} query={query} />
                      ))}
                    </div>
                  </section>
                )}

                {groupedResults.posts.length > 0 && (
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold">Posts ({groupedResults.posts.length})</h2>
                    </div>
                    <div className="space-y-4">
                      {groupedResults.posts.map(result => (
                        <SearchResultCard key={result.id} result={result} query={query} />
                      ))}
                    </div>
                  </section>
                )}

                {groupedResults.courses.length > 0 && (
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold">Courses ({groupedResults.courses.length})</h2>
                    </div>
                    <div className="space-y-4">
                      {groupedResults.courses.map(result => (
                        <SearchResultCard key={result.id} result={result} query={query} />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {showAdvanced && (
        <AdvancedSearchModal
          onClose={() => setShowAdvanced(false)}
          onApply={(advancedFilters) => {
            console.log('Advanced filters:', advancedFilters)
            setShowAdvanced(false)
          }}
        />
      )}
    </div>
  )
}
