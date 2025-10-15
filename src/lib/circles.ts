import { useKV } from '@github/spark/hooks'

export type CircleType = 'public' | 'verified' | 'premium' | 'private'
export type UserRole = 'student' | 'professional' | 'entrepreneur'
export type ActivityLevel = 'very_active' | 'active' | 'moderate'
export type CircleTab = 'feed' | 'members' | 'events' | 'resources' | 'about'

export interface Circle {
  id: string
  name: string
  description: string
  icon?: string
  coverImage?: string
  type: CircleType
  memberCount: number
  activityLevel: ActivityLevel
  topics: string[]
  userRole: UserRole
  createdAt: string
  isVerified: boolean
  isPremium: boolean
  rules?: string
  admins: string[]
  moderators: string[]
}

export interface CircleMember {
  id: string
  userId: string
  circleId: string
  name: string
  avatar?: string
  tagline?: string
  role: 'admin' | 'moderator' | 'member'
  joinedAt: string
  badges: string[]
}

export interface CirclePost {
  id: string
  circleId: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  mediaUrls: string[]
  createdAt: string
  likes: number
  commentCount: number
  hasLiked: boolean
}

export interface PostComment {
  id: string
  postId: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  createdAt: string
  likes: number
  replies: PostComment[]
}

export interface CircleEvent {
  id: string
  circleId: string
  title: string
  description: string
  date: string
  time: string
  location: string
  isVirtual: boolean
  rsvpStatus: 'going' | 'interested' | 'cant_go' | null
  attendeeCount: number
  attendees: Array<{ id: string; name: string; avatar?: string }>
}

export interface CircleResource {
  id: string
  circleId: string
  title: string
  type: 'pdf' | 'doc' | 'link' | 'video'
  url: string
  uploadedBy: string
  uploadedAt: string
  downloadCount: number
  rating: number
}

export interface MentorProfile {
  id: string
  name: string
  avatar?: string
  role: string
  company: string
  expertise: string[]
  menteesHelped: number
  rating: number
  availability: 'available' | 'limited' | 'unavailable'
  industry: string
  experienceLevel: string
}

export interface MentorshipRequest {
  id: string
  mentorId: string
  menteeId: string
  goals: string
  why: string
  availability: string
  status: 'pending' | 'accepted' | 'declined'
  createdAt: string
}

export interface MentorshipSession {
  id: string
  mentorId: string
  menteeId: string
  scheduledAt: string
  duration: number
  notes?: string
  rating?: number
  completed: boolean
}

export function generateMockCircles(): Circle[] {
  return [
    {
      id: 'c1',
      name: 'IIT Aspirants 2025',
      description: 'A community for JEE Advanced aspirants preparing for IIT admissions. Share study tips, resources, and motivation.',
      icon: '🎓',
      coverImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
      type: 'verified',
      memberCount: 3450,
      activityLevel: 'very_active',
      topics: ['JEE', 'IIT', 'Engineering', 'Study Tips'],
      userRole: 'student',
      createdAt: '2024-01-15',
      isVerified: true,
      isPremium: false,
      admins: ['admin1'],
      moderators: ['mod1', 'mod2'],
    },
    {
      id: 'c2',
      name: 'ML & AI Engineers India',
      description: 'Connect with Machine Learning and AI professionals. Discuss latest trends, share projects, and find collaboration opportunities.',
      icon: '🤖',
      coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      type: 'public',
      memberCount: 8920,
      activityLevel: 'very_active',
      topics: ['Machine Learning', 'AI', 'Deep Learning', 'Python'],
      userRole: 'professional',
      createdAt: '2023-11-20',
      isVerified: true,
      isPremium: false,
      admins: ['admin2'],
      moderators: ['mod3'],
    },
    {
      id: 'c3',
      name: 'Startup Founders Network',
      description: 'Exclusive community for startup founders. Share experiences, get feedback, and find co-founders.',
      icon: '🚀',
      coverImage: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
      type: 'premium',
      memberCount: 1250,
      activityLevel: 'active',
      topics: ['Startups', 'Entrepreneurship', 'Funding', 'Business'],
      userRole: 'entrepreneur',
      createdAt: '2024-02-01',
      isVerified: true,
      isPremium: true,
      admins: ['admin3'],
      moderators: [],
    },
    {
      id: 'c4',
      name: 'Data Science Career Path',
      description: 'For aspiring and practicing data scientists. Learn about career transitions, interview prep, and industry insights.',
      icon: '📊',
      coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      type: 'public',
      memberCount: 5670,
      activityLevel: 'active',
      topics: ['Data Science', 'Analytics', 'Career', 'Statistics'],
      userRole: 'professional',
      createdAt: '2023-12-10',
      isVerified: false,
      isPremium: false,
      admins: ['admin4'],
      moderators: ['mod4'],
    },
    {
      id: 'c5',
      name: 'College Placement Prep',
      description: 'Students preparing for campus placements. Mock interviews, coding practice, aptitude tests, and more.',
      icon: '💼',
      coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
      type: 'verified',
      memberCount: 12500,
      activityLevel: 'very_active',
      topics: ['Placements', 'Interviews', 'Coding', 'Aptitude'],
      userRole: 'student',
      createdAt: '2023-09-05',
      isVerified: true,
      isPremium: false,
      admins: ['admin5'],
      moderators: ['mod5', 'mod6'],
    },
    {
      id: 'c6',
      name: 'Women in Tech India',
      description: 'Supporting women pursuing careers in technology. Mentorship, career advice, and networking opportunities.',
      icon: '👩‍💻',
      coverImage: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800',
      type: 'public',
      memberCount: 4320,
      activityLevel: 'active',
      topics: ['Women in Tech', 'Diversity', 'Career', 'Mentorship'],
      userRole: 'professional',
      createdAt: '2024-01-20',
      isVerified: true,
      isPremium: false,
      admins: ['admin6'],
      moderators: ['mod7'],
    },
  ]
}

export function generateMockPosts(circleId: string): CirclePost[] {
  return [
    {
      id: 'p1',
      circleId,
      authorId: 'u1',
      authorName: 'Rahul Sharma',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      content: 'Just cleared my JEE Advanced with AIR 234! Thanks to this community for all the support and motivation. Happy to answer any questions about my preparation strategy.',
      mediaUrls: [],
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      likes: 234,
      commentCount: 45,
      hasLiked: false,
    },
    {
      id: 'p2',
      circleId,
      authorId: 'u2',
      authorName: 'Priya Patel',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      content: 'Can someone recommend good resources for organic chemistry? I\'m struggling with reaction mechanisms.',
      mediaUrls: [],
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      likes: 28,
      commentCount: 18,
      hasLiked: false,
    },
    {
      id: 'p3',
      circleId,
      authorId: 'u3',
      authorName: 'Amit Kumar',
      authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
      content: 'Study group forming for weekend revision sessions. We\'re covering Mathematics chapters 10-15. DM if interested!',
      mediaUrls: ['https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600'],
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      likes: 56,
      commentCount: 23,
      hasLiked: true,
    },
  ]
}

export function generateMockMentors(): MentorProfile[] {
  return [
    {
      id: 'm1',
      name: 'Dr. Ananya Singh',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
      role: 'Senior ML Engineer',
      company: 'Google',
      expertise: ['Machine Learning', 'Deep Learning', 'Career Transition', 'Interview Prep'],
      menteesHelped: 127,
      rating: 4.9,
      availability: 'available',
      industry: 'Technology',
      experienceLevel: '10+ years',
    },
    {
      id: 'm2',
      name: 'Rajesh Mehta',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
      role: 'Product Manager',
      company: 'Microsoft',
      expertise: ['Product Management', 'Strategy', 'Leadership', 'B2B SaaS'],
      menteesHelped: 89,
      rating: 4.8,
      availability: 'limited',
      industry: 'Technology',
      experienceLevel: '12+ years',
    },
    {
      id: 'm3',
      name: 'Sneha Reddy',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
      role: 'Startup Founder & CEO',
      company: 'TechVentures',
      expertise: ['Entrepreneurship', 'Fundraising', 'Business Strategy', 'Team Building'],
      menteesHelped: 64,
      rating: 4.9,
      availability: 'available',
      industry: 'Startups',
      experienceLevel: '8+ years',
    },
    {
      id: 'm4',
      name: 'Vikram Choudhary',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
      role: 'Data Science Lead',
      company: 'Amazon',
      expertise: ['Data Science', 'Analytics', 'SQL', 'Python', 'Statistics'],
      menteesHelped: 156,
      rating: 4.7,
      availability: 'available',
      industry: 'Technology',
      experienceLevel: '9+ years',
    },
  ]
}

export function useCircles() {
  const [myCircles, setMyCircles] = useKV<string[]>('user_circles', [])
  const [allCircles] = useKV<Circle[]>('all_circles', generateMockCircles())

  const joinCircle = (circleId: string) => {
    setMyCircles((current = []) => {
      if (!current.includes(circleId)) {
        return [...current, circleId]
      }
      return current
    })
  }

  const leaveCircle = (circleId: string) => {
    setMyCircles((current = []) => current.filter(id => id !== circleId))
  }

  const isJoined = (circleId: string) => {
    return (myCircles || []).includes(circleId)
  }

  return {
    myCircles: myCircles || [],
    allCircles: allCircles || [],
    joinCircle,
    leaveCircle,
    isJoined,
  }
}
