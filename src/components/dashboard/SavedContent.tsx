import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { BookmarkSimple, Star, Article, VideoCamera, Trash } from '@phosphor-icons/react'

interface SavedItem {
  id: string
  type: 'review' | 'article' | 'video'
  title: string
  description: string
  author: string
  savedDate: string
  category: string
}

export function SavedContent() {
  const savedItems: SavedItem[] = [
    {
      id: '1',
      type: 'review',
      title: 'IIT Delhi CSE Complete Review',
      description: 'Detailed review covering placements, campus life, and academics',
      author: 'Rahul Kumar',
      savedDate: '2024-03-15',
      category: 'Engineering'
    },
    {
      id: '2',
      type: 'article',
      title: 'How to crack IIT JEE in 2024',
      description: 'Comprehensive guide with preparation strategy and tips',
      author: 'Priya Sharma',
      savedDate: '2024-03-10',
      category: 'Exam Prep'
    },
    {
      id: '3',
      type: 'video',
      title: 'Day in the life of IIT student',
      description: 'Campus tour and daily routine at IIT Bombay',
      author: 'Amit Singh',
      savedDate: '2024-03-05',
      category: 'Campus Life'
    },
    {
      id: '4',
      type: 'review',
      title: 'Tech Mahindra Work Culture Review',
      description: 'Honest review from a software engineer perspective',
      author: 'Neha Gupta',
      savedDate: '2024-02-28',
      category: 'Professional'
    },
    {
      id: '5',
      type: 'article',
      title: 'Career switch from civil to software',
      description: 'Complete roadmap for non-CS students entering tech',
      author: 'Vikram Patel',
      savedDate: '2024-02-20',
      category: 'Career Switch'
    },
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case 'review':
        return <Star size={24} weight="duotone" className="text-secondary" />
      case 'article':
        return <Article size={24} weight="duotone" className="text-primary" />
      case 'video':
        return <VideoCamera size={24} weight="duotone" className="text-success" />
      default:
        return <BookmarkSimple size={24} weight="duotone" />
    }
  }

  const filterByType = (type?: string) => {
    if (!type) return savedItems
    return savedItems.filter(item => item.type === type)
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Saved Content</h1>
          <p className="text-muted-foreground">
            Your bookmarked reviews, articles, and videos
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2 mb-2">
              <Star size={20} weight="duotone" className="text-secondary" />
              <span className="text-sm font-medium">Reviews</span>
            </div>
            <CardTitle className="text-3xl">
              {filterByType('review').length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2 mb-2">
              <Article size={20} weight="duotone" className="text-primary" />
              <span className="text-sm font-medium">Articles</span>
            </div>
            <CardTitle className="text-3xl">
              {filterByType('article').length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2 mb-2">
              <VideoCamera size={20} weight="duotone" className="text-success" />
              <span className="text-sm font-medium">Videos</span>
            </div>
            <CardTitle className="text-3xl">
              {filterByType('video').length}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All ({savedItems.length})</TabsTrigger>
          <TabsTrigger value="reviews">Reviews ({filterByType('review').length})</TabsTrigger>
          <TabsTrigger value="articles">Articles ({filterByType('article').length})</TabsTrigger>
          <TabsTrigger value="videos">Videos ({filterByType('video').length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3">
          {savedItems.map((item) => (
            <Card key={item.id} className="hover:bg-muted/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <Badge variant="secondary">{item.category}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        By {item.author} • Saved {new Date(item.savedDate).toLocaleDateString()}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">View</Button>
                        <Button size="sm" variant="ghost" className="gap-1">
                          <Trash size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="reviews" className="space-y-3">
          {filterByType('review').map((item) => (
            <Card key={item.id} className="hover:bg-muted/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <Badge variant="secondary">{item.category}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        By {item.author} • Saved {new Date(item.savedDate).toLocaleDateString()}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">View</Button>
                        <Button size="sm" variant="ghost" className="gap-1">
                          <Trash size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="articles" className="space-y-3">
          {filterByType('article').map((item) => (
            <Card key={item.id} className="hover:bg-muted/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <Badge variant="secondary">{item.category}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        By {item.author} • Saved {new Date(item.savedDate).toLocaleDateString()}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">View</Button>
                        <Button size="sm" variant="ghost" className="gap-1">
                          <Trash size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="videos" className="space-y-3">
          {filterByType('video').map((item) => (
            <Card key={item.id} className="hover:bg-muted/50 transition-colors">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    {getIcon(item.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <Badge variant="secondary">{item.category}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        By {item.author} • Saved {new Date(item.savedDate).toLocaleDateString()}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">View</Button>
                        <Button size="sm" variant="ghost" className="gap-1">
                          <Trash size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
