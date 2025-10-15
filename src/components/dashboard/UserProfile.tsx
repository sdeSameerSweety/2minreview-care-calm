import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { useAuth } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { 
  Camera, 
  MapPin, 
  Calendar, 
  CheckCircle,
  LinkedinLogo,
  Envelope,
  GraduationCap,
  Star,
  Eye,
  ThumbsUp,
  Trophy
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ProfileData {
  name: string
  bio: string
  location: string
  tagline: string
  coverImage?: string
  avatarImage?: string
}

interface EducationEntry {
  id: string
  institution: string
  degree: string
  field: string
  startYear: string
  endYear: string
  description: string
}

interface Achievement {
  id: string
  title: string
  icon: string
  date: string
}

export function UserProfile() {
  const { user } = useAuth()
  const [profileData, setProfileData] = useKV<ProfileData>('user_profile', {
    name: user?.name || '',
    bio: 'Passionate about technology and learning',
    location: 'Mumbai, India',
    tagline: 'Aspiring Software Engineer',
  })
  const [education, setEducation] = useKV<EducationEntry[]>('user_education', [
    {
      id: '1',
      institution: 'XYZ University',
      degree: 'Bachelor of Technology',
      field: 'Computer Science',
      startYear: '2020',
      endYear: '2024',
      description: 'Focus on AI/ML and Full-Stack Development'
    }
  ])
  const [skills] = useKV<string[]>('user_skills', [
    'React', 'TypeScript', 'Node.js', 'Python', 'Machine Learning', 'UI/UX Design'
  ])
  const [achievements] = useKV<Achievement[]>('user_achievements', [
    { id: '1', title: 'Helpful Reviewer', icon: 'star', date: '2024-01' },
    { id: '2', title: 'Community Champion', icon: 'trophy', date: '2024-02' },
    { id: '3', title: 'Early Adopter', icon: 'check', date: '2024-01' },
  ])

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState<ProfileData>(profileData || {
    name: user?.name || '',
    bio: '',
    location: '',
    tagline: '',
  })

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const handleSave = () => {
    setProfileData(editForm)
    setIsEditing(false)
    toast.success('Profile updated successfully!')
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <Card className="relative overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-primary via-secondary to-accent relative">
          {isEditing && (
            <Button
              size="sm"
              variant="secondary"
              className="absolute top-4 right-4"
            >
              <Camera size={16} className="mr-2" />
              Change Cover
            </Button>
          )}
        </div>

        <CardContent className="pt-0">
          <div className="flex flex-col sm:flex-row gap-4 -mt-16 relative">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-card">
                <AvatarImage src={profileData?.avatarImage} />
                <AvatarFallback className="bg-primary/10 text-primary text-3xl">
                  {getInitials(profileData?.name || user?.name || 'U')}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute bottom-0 right-0 rounded-full h-10 w-10"
                >
                  <Camera size={16} />
                </Button>
              )}
            </div>

            <div className="flex-1 mt-16 sm:mt-20">
              {isEditing ? (
                <div className="space-y-3">
                  <Input
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    placeholder="Your name"
                    className="text-2xl font-bold h-auto"
                  />
                  <Input
                    value={editForm.tagline}
                    onChange={(e) => setEditForm({ ...editForm, tagline: e.target.value })}
                    placeholder="Your tagline"
                  />
                </div>
              ) : (
                <>
                  <h1 className="text-3xl font-bold mb-1">{profileData?.name || user?.name}</h1>
                  <p className="text-muted-foreground mb-3">{profileData?.tagline}</p>
                </>
              )}

              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  {isEditing ? (
                    <Input
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className="h-6 w-32"
                    />
                  ) : (
                    <span>{profileData?.location}</span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>Joined January 2024</span>
                </div>
              </div>

              <div className="flex gap-2 mt-3">
                <Badge variant="secondary" className="gap-1">
                  <CheckCircle size={14} weight="fill" />
                  Email Verified
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <LinkedinLogo size={14} weight="fill" />
                  LinkedIn
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <GraduationCap size={14} />
                  College
                </Badge>
              </div>
            </div>

            <div className="flex gap-2 sm:mt-20">
              {isEditing ? (
                <>
                  <Button onClick={handleSave}>Save Changes</Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
              )}
            </div>
          </div>

          {isEditing ? (
            <div className="mt-6">
              <Label>Bio</Label>
              <Textarea
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                placeholder="Tell us about yourself..."
                rows={3}
                className="mt-2"
              />
            </div>
          ) : (
            profileData?.bio && (
              <p className="mt-6 text-muted-foreground">{profileData.bio}</p>
            )
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="content" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="content">My Content</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground">Reviews</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">45</div>
                  <div className="text-sm text-muted-foreground">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">89</div>
                  <div className="text-sm text-muted-foreground">Comments</div>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex items-center justify-around text-sm">
                <div className="flex items-center gap-2">
                  <Eye size={16} className="text-muted-foreground" />
                  <span>12.5K views</span>
                </div>
                <div className="flex items-center gap-2">
                  <ThumbsUp size={16} className="text-muted-foreground" />
                  <span>1.2K helpful votes</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                    <Star size={24} weight="duotone" className="text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">IIT Delhi CSE Review</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Detailed review of campus life, placements...
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>2 weeks ago</span>
                      <span>•</span>
                      <span>1.2K views</span>
                      <span>•</span>
                      <span>48 helpful</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="education" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Education History</CardTitle>
                <Button size="sm">Add Education</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {education?.map((entry) => (
                <div key={entry.id} className="relative pl-6 border-l-2 border-muted">
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                  <div className="space-y-2">
                    <div>
                      <h4 className="font-semibold">{entry.degree} in {entry.field}</h4>
                      <p className="text-sm text-muted-foreground">{entry.institution}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {entry.startYear} - {entry.endYear}
                    </p>
                    <p className="text-sm">{entry.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Skills & Interests</CardTitle>
                <Button size="sm">Add Skills</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills?.map((skill, i) => (
                  <Badge key={i} variant="secondary" className="text-sm px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Achievements</CardTitle>
              <CardDescription>Badges earned through your contributions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {achievements?.map((achievement) => (
                  <div
                    key={achievement.id}
                    className="flex flex-col items-center gap-2 p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="p-3 rounded-full bg-secondary/10">
                      <Trophy size={32} weight="duotone" className="text-secondary" />
                    </div>
                    <h4 className="font-semibold text-center text-sm">{achievement.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {new Date(achievement.date).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
