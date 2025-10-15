import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Star, MapPin, CheckCircle, ThumbsUp, ChatCircle } from '@phosphor-icons/react'
import { type SearchResult } from '@/lib/search'

interface SearchResultCardProps {
  result: SearchResult
  query: string
}

export default function SearchResultCard({ result, query }: SearchResultCardProps) {
  const highlightMatch = (text: string) => {
    if (!query) return text
    const parts = text.split(new RegExp(`(${query})`, 'gi'))
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-yellow-200 text-foreground">
          {part}
        </mark>
      ) : (
        part
      )
    )
  }

  if (result.type === 'colleges') {
    return (
      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex gap-4">
          <div className="text-4xl flex-shrink-0">{result.imageUrl}</div>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold mb-1">{highlightMatch(result.title)}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={14} />
                  {result.location}
                  {result.verified && (
                    <>
                      <span>•</span>
                      <CheckCircle size={14} className="text-success" />
                      <span className="text-success">Verified</span>
                    </>
                  )}
                </div>
              </div>
              {result.rating && (
                <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                  <Star size={16} weight="fill" className="text-primary" />
                  <span className="font-semibold text-primary">{result.rating}</span>
                  <span className="text-xs text-muted-foreground">({result.reviewCount})</span>
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3">{result.description}</p>
            <div className="flex items-center gap-4 text-sm">
              {result.metadata?.fee && (
                <div>
                  <span className="text-muted-foreground">Avg Fee:</span>{' '}
                  <span className="font-medium">₹{(result.metadata.fee / 100000).toFixed(2)}L</span>
                </div>
              )}
              {result.metadata?.placementRate && (
                <div>
                  <span className="text-muted-foreground">Placement:</span>{' '}
                  <span className="font-medium">{result.metadata.placementRate}%</span>
                </div>
              )}
              {result.metadata?.type && (
                <Badge variant="secondary" className="capitalize">
                  {result.metadata.type}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  if (result.type === 'people') {
    return (
      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 text-2xl">
            <AvatarFallback>{result.avatar}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold">{highlightMatch(result.title)}</h3>
              {result.verified && <CheckCircle size={18} weight="fill" className="text-primary" />}
            </div>
            <p className="text-sm text-muted-foreground mb-1">{result.subtitle}</p>
            <p className="text-sm">{result.description}</p>
          </div>
        </div>
      </Card>
    )
  }

  if (result.type === 'reviews') {
    return (
      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1">{highlightMatch(result.title)}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{result.subtitle}</span>
              {result.date && (
                <>
                  <span>•</span>
                  <span>{new Date(result.date).toLocaleDateString()}</span>
                </>
              )}
            </div>
          </div>
          {result.rating && (
            <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded flex-shrink-0">
              <Star size={16} weight="fill" className="text-primary" />
              <span className="font-semibold text-primary">{result.rating}</span>
            </div>
          )}
        </div>
        <p className="text-sm text-foreground mb-3">{highlightMatch(result.description)}</p>
        {result.highlights && result.highlights.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {result.highlights.map((highlight, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {highlight}
              </Badge>
            ))}
          </div>
        )}
      </Card>
    )
  }

  if (result.type === 'posts') {
    return (
      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <h3 className="text-lg font-semibold mb-2">{highlightMatch(result.title)}</h3>
        <p className="text-sm text-muted-foreground mb-3">{result.subtitle}</p>
        <p className="text-sm mb-4">{highlightMatch(result.description)}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          {result.metadata?.likes && (
            <div className="flex items-center gap-1">
              <ThumbsUp size={14} />
              {result.metadata.likes}
            </div>
          )}
          {result.metadata?.comments && (
            <div className="flex items-center gap-1">
              <ChatCircle size={14} />
              {result.metadata.comments}
            </div>
          )}
          {result.date && <span>•</span>}
          {result.date && <span>{new Date(result.date).toLocaleDateString()}</span>}
        </div>
      </Card>
    )
  }

  if (result.type === 'courses') {
    return (
      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex gap-4">
          <div className="text-4xl flex-shrink-0">{result.imageUrl}</div>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-lg font-semibold mb-1">{highlightMatch(result.title)}</h3>
                <p className="text-sm text-muted-foreground">{result.subtitle}</p>
              </div>
              {result.rating && (
                <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                  <Star size={16} weight="fill" className="text-primary" />
                  <span className="font-semibold text-primary">{result.rating}</span>
                  <span className="text-xs text-muted-foreground">({result.reviewCount})</span>
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-3">{result.description}</p>
            <div className="flex items-center gap-4 text-sm">
              {result.metadata?.price && (
                <div>
                  <span className="font-semibold text-primary">₹{result.metadata.price}</span>
                </div>
              )}
              {result.metadata?.level && (
                <Badge variant="secondary" className="capitalize">
                  {result.metadata.level}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return null
}
