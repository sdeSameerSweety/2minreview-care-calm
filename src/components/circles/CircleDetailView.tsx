import { useState } from 'react'
import { ArrowLeft, UserPlus, Gear, Users, CalendarDots, Folder, Info, PaperPlaneRight, Heart, ChatCircle, Share, Image as ImageIcon, Video, Link as LinkIcon, ChartBar } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Circle, generateMockPosts, CirclePost } from '@/lib/circles'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface CircleDetailViewProps {
  circle: Circle
  isJoined: boolean
  onBack: () => void
  onJoin: () => void
  onLeave: () => void
}

export function CircleDetailView({ circle, isJoined, onBack, onJoin, onLeave }: CircleDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'feed' | 'members' | 'events' | 'resources' | 'about'>('feed')
  const [posts, setPosts] = useState<CirclePost[]>(generateMockPosts(circle.id))
  const [newPostContent, setNewPostContent] = useState('')

  const handlePost = () => {
    if (!newPostContent.trim()) return

    const newPost: CirclePost = {
      id: `p${Date.now()}`,
      circleId: circle.id,
      authorId: 'current_user',
      authorName: 'You',
      content: newPostContent,
      mediaUrls: [],
      createdAt: new Date().toISOString(),
      likes: 0,
      commentCount: 0,
      hasLiked: false,
    }

    setPosts([newPost, ...posts])
    setNewPostContent('')
    toast.success('Posted successfully!')
  }

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          hasLiked: !post.hasLiked,
          likes: post.hasLiked ? post.likes - 1 : post.likes + 1,
        }
      }
      return post
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-48 bg-gradient-to-br from-primary/30 to-secondary/30 overflow-hidden">
        {circle.coverImage && (
          <img src={circle.coverImage} alt="" className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="relative -mt-16 mb-6">
          <div className="bg-card rounded-lg p-6 shadow-lg">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="mb-4"
            >
              <ArrowLeft className="mr-2" />
              Back to Circles
            </Button>

            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="text-6xl">{circle.icon || '👥'}</div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">{circle.name}</h1>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Users size={16} />
                      <span>{circle.memberCount.toLocaleString()} members</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className={cn(
                        'w-2 h-2 rounded-full',
                        circle.activityLevel === 'very_active' && 'bg-green-500',
                        circle.activityLevel === 'active' && 'bg-blue-500',
                        circle.activityLevel === 'moderate' && 'bg-yellow-500'
                      )} />
                      <span className="capitalize">{circle.activityLevel.replace('_', ' ')}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {circle.topics.map(topic => (
                      <Badge key={topic} variant="secondary">{topic}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                {isJoined && (
                  <Button variant="outline" size="sm">
                    <UserPlus className="mr-2" size={16} />
                    Invite
                  </Button>
                )}
                <Button
                  onClick={isJoined ? onLeave : onJoin}
                  variant={isJoined ? 'outline' : 'default'}
                >
                  {isJoined ? 'Leave Circle' : 'Join Circle'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
          <TabsList className="w-full justify-start">
            <TabsTrigger value="feed">Feed</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>

          <TabsContent value="feed" className="space-y-4 mt-6">
            {isJoined && (
              <Card>
                <CardContent className="pt-6">
                  <Textarea
                    placeholder="What's on your mind?"
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="mb-4 min-h-[100px]"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <ImageIcon className="mr-2" size={16} />
                        Image
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video className="mr-2" size={16} />
                        Video
                      </Button>
                      <Button variant="ghost" size="sm">
                        <LinkIcon className="mr-2" size={16} />
                        Link
                      </Button>
                    </div>
                    <Button onClick={handlePost} disabled={!newPostContent.trim()}>
                      <PaperPlaneRight className="mr-2" size={16} />
                      Post
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {posts.map(post => (
              <PostCard key={post.id} post={post} onLike={handleLike} />
            ))}

            {posts.length === 0 && (
              <Card>
                <CardContent className="py-12 text-center">
                  <ChatCircle size={48} className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
                  <p className="text-muted-foreground">
                    {isJoined ? 'Be the first to start the conversation!' : 'Join the circle to see posts'}
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="members" className="mt-6">
            <Card>
              <CardContent className="py-12 text-center">
                <Users size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Members</h3>
                <p className="text-muted-foreground">Member list feature coming soon</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="events" className="mt-6">
            <Card>
              <CardContent className="py-12 text-center">
                <CalendarDots size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Events</h3>
                <p className="text-muted-foreground">No upcoming events scheduled</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="mt-6">
            <Card>
              <CardContent className="py-12 text-center">
                <Folder size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Resources</h3>
                <p className="text-muted-foreground">No resources shared yet</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about" className="mt-6">
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold">About</h2>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground">{circle.description}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Circle Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Users className="text-muted-foreground" size={20} />
                      <div>
                        <div className="font-medium">{circle.memberCount.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Members</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <ChatCircle className="text-muted-foreground" size={20} />
                      <div>
                        <div className="font-medium">{posts.length}</div>
                        <div className="text-sm text-muted-foreground">Posts</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Created</h3>
                  <p className="text-muted-foreground">{new Date(circle.createdAt).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

interface PostCardProps {
  post: CirclePost
  onLike: (postId: string) => void
}

function PostCard({ post, onLike }: PostCardProps) {
  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000)
    if (seconds < 60) return 'just now'
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={post.authorAvatar} />
            <AvatarFallback>{post.authorName[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold">{post.authorName}</div>
            <div className="text-sm text-muted-foreground">{timeAgo(post.createdAt)}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap">{post.content}</p>
        {post.mediaUrls.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {post.mediaUrls.map((url, i) => (
              <img key={i} src={url} alt="" className="rounded-lg w-full object-cover h-48" />
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="justify-between border-t pt-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onLike(post.id)}
          className={cn(post.hasLiked && 'text-red-500')}
        >
          <Heart weight={post.hasLiked ? 'fill' : 'regular'} className="mr-2" size={18} />
          {post.likes > 0 && post.likes}
        </Button>
        <Button variant="ghost" size="sm">
          <ChatCircle className="mr-2" size={18} />
          {post.commentCount > 0 && post.commentCount}
        </Button>
        <Button variant="ghost" size="sm">
          <Share size={18} />
        </Button>
      </CardFooter>
    </Card>
  )
}
