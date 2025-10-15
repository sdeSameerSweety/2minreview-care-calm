export type SearchEntityType = 'all' | 'reviews' | 'colleges' | 'courses' | 'people' | 'posts'
export type SearchSortOption = 'relevance' | 'recent' | 'most-helpful' | 'highest-rated'
export type SearchTimeFilter = 'any' | 'week' | 'month' | 'year'
export type SearchRatingFilter = 'all' | '5' | '4+' | '3+' | '2+' | '1+'
export type SearchLanguageFilter = 'all' | 'en' | 'hi' | 'regional'

export interface SearchFilters {
  type: SearchEntityType
  rating: SearchRatingFilter
  time: SearchTimeFilter
  language: SearchLanguageFilter
  verifiedOnly: boolean
}

export interface SearchResult {
  id: string
  type: SearchEntityType
  title: string
  subtitle?: string
  description: string
  rating?: number
  reviewCount?: number
  location?: string
  avatar?: string
  imageUrl?: string
  verified?: boolean
  date?: string
  highlights?: string[]
  metadata?: Record<string, any>
}

export interface SearchSuggestion {
  text: string
  type: 'recent' | 'trending' | 'entity'
  count?: number
}

export interface CollegeEntity {
  id: string
  name: string
  logo: string
  location: string
  rating: number
  reviewCount: number
  averageFee: number
  placementRate: number
  established: number
  type: 'government' | 'private'
  courses: string[]
}

export interface CourseEntity {
  id: string
  name: string
  platform: string
  rating: number
  reviewCount: number
  price: number
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  thumbnail: string
}

export interface CompanyEntity {
  id: string
  name: string
  logo: string
  industry: string
  location: string
  rating: number
  reviewCount: number
  size: string
}

const mockColleges: CollegeEntity[] = [
  {
    id: 'vit-vellore',
    name: 'VIT University, Vellore',
    logo: '🏛️',
    location: 'Vellore, Tamil Nadu',
    rating: 4.3,
    reviewCount: 2847,
    averageFee: 185000,
    placementRate: 87,
    established: 1984,
    type: 'private',
    courses: ['Engineering', 'Management', 'Science']
  },
  {
    id: 'iit-delhi',
    name: 'IIT Delhi',
    logo: '🎓',
    location: 'New Delhi',
    rating: 4.7,
    reviewCount: 3256,
    averageFee: 200000,
    placementRate: 94,
    established: 1961,
    type: 'government',
    courses: ['Engineering', 'Management', 'Science', 'Design']
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani',
    logo: '🏫',
    location: 'Pilani, Rajasthan',
    rating: 4.5,
    reviewCount: 2134,
    averageFee: 450000,
    placementRate: 91,
    established: 1964,
    type: 'private',
    courses: ['Engineering', 'Pharmacy', 'Science']
  }
]

const mockCourses: CourseEntity[] = [
  {
    id: 'ml-stanford',
    name: 'Machine Learning Specialization',
    platform: 'Coursera',
    rating: 4.9,
    reviewCount: 124567,
    price: 3999,
    duration: '3 months',
    level: 'intermediate',
    thumbnail: '📊'
  },
  {
    id: 'web-dev-udemy',
    name: 'Complete Web Development Bootcamp',
    platform: 'Udemy',
    rating: 4.7,
    reviewCount: 89234,
    price: 799,
    duration: '2 months',
    level: 'beginner',
    thumbnail: '💻'
  }
]

const mockCompanies: CompanyEntity[] = [
  {
    id: 'google-india',
    name: 'Google India',
    logo: '🔍',
    industry: 'Technology',
    location: 'Bangalore, Karnataka',
    rating: 4.6,
    reviewCount: 8945,
    size: '10,000+'
  },
  {
    id: 'tcs',
    name: 'Tata Consultancy Services',
    logo: '💼',
    industry: 'IT Services',
    location: 'Mumbai, Maharashtra',
    rating: 4.1,
    reviewCount: 15678,
    size: '100,000+'
  }
]

const mockReviews: SearchResult[] = [
  {
    id: 'rev-1',
    type: 'reviews',
    title: 'VIT Vellore B.Tech CSE Review',
    subtitle: 'By Rahul Kumar • Verified Student',
    description: 'Great infrastructure and placement opportunities. The campus life is amazing with lots of clubs and activities. Faculty is experienced but could be more approachable.',
    rating: 4.5,
    verified: true,
    date: '2024-01-15',
    highlights: ['infrastructure', 'placement', 'campus life']
  },
  {
    id: 'rev-2',
    type: 'reviews',
    title: 'IIT Delhi MBA Experience',
    subtitle: 'By Priya Sharma • Alumni',
    description: 'Exceptional faculty and industry connections. The rigorous curriculum prepares you well for corporate challenges. Amazing peer group and learning environment.',
    rating: 4.8,
    verified: true,
    date: '2024-01-20',
    highlights: ['faculty', 'curriculum', 'peer group']
  }
]

const mockPeople: SearchResult[] = [
  {
    id: 'user-1',
    type: 'people',
    title: 'Vikram Singh',
    subtitle: 'Software Engineer @ Google',
    description: 'IIT Delhi Alumni • Mentor for CS students • 500+ connections',
    avatar: '👨‍💻',
    verified: true
  },
  {
    id: 'user-2',
    type: 'people',
    title: 'Anjali Mehta',
    subtitle: 'Product Manager @ Microsoft',
    description: 'MBA from IIM Ahmedabad • Career coach • Active mentor',
    avatar: '👩‍💼',
    verified: true
  }
]

const mockPosts: SearchResult[] = [
  {
    id: 'post-1',
    type: 'posts',
    title: 'How I cracked GATE with self-study',
    subtitle: 'Posted in Engineering Circle',
    description: 'Sharing my complete preparation strategy and resources that helped me score 98 percentile in GATE CS 2024...',
    date: '2024-01-22',
    metadata: { likes: 234, comments: 45 }
  }
]

const trendingSearches = [
  'VIT Vellore placements',
  'IIT JEE preparation',
  'MBA colleges ranking',
  'Google interview tips',
  'Data science courses'
]

const recentSearchesKey = 'search-recent-searches'

export function performSearch(query: string, filters: SearchFilters, sort: SearchSortOption): SearchResult[] {
  if (!query.trim()) return []

  const results: SearchResult[] = []
  const lowerQuery = query.toLowerCase()

  if (filters.type === 'all' || filters.type === 'colleges') {
    mockColleges.forEach(college => {
      if (college.name.toLowerCase().includes(lowerQuery) || college.location.toLowerCase().includes(lowerQuery)) {
        results.push({
          id: college.id,
          type: 'colleges',
          title: college.name,
          subtitle: college.location,
          description: `${college.courses.join(', ')} • Established ${college.established}`,
          rating: college.rating,
          reviewCount: college.reviewCount,
          location: college.location,
          imageUrl: college.logo,
          verified: true,
          metadata: {
            fee: college.averageFee,
            placementRate: college.placementRate,
            type: college.type
          }
        })
      }
    })
  }

  if (filters.type === 'all' || filters.type === 'courses') {
    mockCourses.forEach(course => {
      if (course.name.toLowerCase().includes(lowerQuery) || course.platform.toLowerCase().includes(lowerQuery)) {
        results.push({
          id: course.id,
          type: 'courses',
          title: course.name,
          subtitle: `${course.platform} • ${course.duration}`,
          description: `${course.level} level course`,
          rating: course.rating,
          reviewCount: course.reviewCount,
          imageUrl: course.thumbnail,
          metadata: {
            price: course.price,
            level: course.level
          }
        })
      }
    })
  }

  if (filters.type === 'all' || filters.type === 'people') {
    mockPeople.forEach(person => {
      if (person.title.toLowerCase().includes(lowerQuery) || person.description.toLowerCase().includes(lowerQuery)) {
        results.push(person)
      }
    })
  }

  if (filters.type === 'all' || filters.type === 'reviews') {
    mockReviews.forEach(review => {
      if (review.title.toLowerCase().includes(lowerQuery) || review.description.toLowerCase().includes(lowerQuery)) {
        results.push(review)
      }
    })
  }

  if (filters.type === 'all' || filters.type === 'posts') {
    mockPosts.forEach(post => {
      if (post.title.toLowerCase().includes(lowerQuery) || post.description.toLowerCase().includes(lowerQuery)) {
        results.push(post)
      }
    })
  }

  if (filters.verifiedOnly) {
    return results.filter(r => r.verified)
  }

  return results
}

export function getSearchSuggestions(query: string, recentSearches: string[]): SearchSuggestion[] {
  const suggestions: SearchSuggestion[] = []

  if (query.length < 2) {
    recentSearches.slice(0, 5).forEach(search => {
      suggestions.push({ text: search, type: 'recent' })
    })
    return suggestions
  }

  const lowerQuery = query.toLowerCase()

  trendingSearches.forEach(trending => {
    if (trending.toLowerCase().includes(lowerQuery)) {
      suggestions.push({ text: trending, type: 'trending', count: Math.floor(Math.random() * 1000) + 100 })
    }
  })

  mockColleges.forEach(college => {
    if (college.name.toLowerCase().includes(lowerQuery)) {
      suggestions.push({ text: college.name, type: 'entity' })
    }
  })

  return suggestions.slice(0, 8)
}

export async function saveRecentSearch(search: string) {
  const recent = await getRecentSearches()
  const updated = [search, ...recent.filter(s => s !== search)].slice(0, 10)
  await window.spark.kv.set(recentSearchesKey, updated)
}

export async function getRecentSearches(): Promise<string[]> {
  return (await window.spark.kv.get<string[]>(recentSearchesKey)) || []
}

export async function clearRecentSearches() {
  await window.spark.kv.delete(recentSearchesKey)
}

export function getTrendingSearches(): SearchSuggestion[] {
  return trendingSearches.map(text => ({
    text,
    type: 'trending',
    count: Math.floor(Math.random() * 1000) + 100
  }))
}

export function highlightText(text: string, query: string): string {
  if (!query.trim()) return text
  const regex = new RegExp(`(${query})`, 'gi')
  return text.replace(regex, '<mark class="bg-yellow-200 text-foreground">$1</mark>')
}

export function getColleges(): CollegeEntity[] {
  return mockColleges
}

export function getCourses(): CourseEntity[] {
  return mockCourses
}

export function getCompanies(): CompanyEntity[] {
  return mockCompanies
}

export function getCollegeById(id: string): CollegeEntity | undefined {
  return mockColleges.find(c => c.id === id)
}

export function getCourseById(id: string): CourseEntity | undefined {
  return mockCourses.find(c => c.id === id)
}

export function getCompanyById(id: string): CompanyEntity | undefined {
  return mockCompanies.find(c => c.id === id)
}
