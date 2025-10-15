import { useKV } from '@github/spark/hooks'

export type EntityType = 'college' | 'course' | 'company' | 'tool'
export type VerificationStatus = 'verified' | 'unverified' | 'pending'
export type ReviewLanguage = 'en' | 'hi' | 'regional'

export interface Entity {
  id: string
  name: string
  type: EntityType
  logo?: string
  averageRating: number
  totalReviews: number
  verifiedPercentage: number
}

export interface DimensionRating {
  dimension: string
  rating: number
}

export interface ReviewMedia {
  id: string
  type: 'image' | 'video'
  url: string
  thumbnail?: string
}

export interface Review {
  id: string
  entityId: string
  entity: Entity
  userId: string
  userName: string
  userAvatar?: string
  verified: VerificationStatus
  credibilityScore: number
  rating: number
  dimensionRatings: DimensionRating[]
  title: string
  content: string
  pros: string[]
  cons: string[]
  language: ReviewLanguage
  dateRange?: {
    from: string
    to: string
  }
  media: ReviewMedia[]
  helpful: number
  comments: number
  isPremium: boolean
  createdAt: string
  verificationDocs?: string[]
}

export interface ReviewComment {
  id: string
  reviewId: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  createdAt: string
  parentId?: string
  replies?: ReviewComment[]
}

export interface ReviewFilters {
  entityTypes: EntityType[]
  minRating: number
  verifiedOnly: boolean
  language: ReviewLanguage[]
  sortBy: 'recent' | 'helpful' | 'rating'
  searchQuery: string
}

export interface ReviewFormData {
  entityId: string
  rating: number
  dimensionRatings: DimensionRating[]
  title: string
  content: string
  pros: string[]
  cons: string[]
  dateRange?: {
    from: string
    to: string
  }
  media: File[]
  verificationDocs?: File[]
}

export const defaultFilters: ReviewFilters = {
  entityTypes: [],
  minRating: 0,
  verifiedOnly: false,
  language: [],
  sortBy: 'recent',
  searchQuery: '',
}

export const getDimensionsForEntityType = (type: EntityType): string[] => {
  switch (type) {
    case 'college':
      return ['Academics', 'Placements', 'Infrastructure', 'Campus Life']
    case 'course':
      return ['Content Quality', 'Instructor', 'Value for Money']
    case 'company':
      return ['Work Culture', 'Growth', 'Compensation', 'Work-Life Balance']
    case 'tool':
      return ['Ease of Use', 'Features', 'Support', 'Value']
    default:
      return []
  }
}

export function generateMockEntities(): Entity[] {
  return [
    {
      id: 'entity_1',
      name: 'IIT Delhi',
      type: 'college',
      logo: '🎓',
      averageRating: 4.5,
      totalReviews: 234,
      verifiedPercentage: 85,
    },
    {
      id: 'entity_2',
      name: 'Complete Web Development Bootcamp',
      type: 'course',
      logo: '💻',
      averageRating: 4.7,
      totalReviews: 1523,
      verifiedPercentage: 92,
    },
    {
      id: 'entity_3',
      name: 'Google India',
      type: 'company',
      logo: '🏢',
      averageRating: 4.3,
      totalReviews: 456,
      verifiedPercentage: 78,
    },
    {
      id: 'entity_4',
      name: 'Notion',
      type: 'tool',
      logo: '🛠️',
      averageRating: 4.6,
      totalReviews: 789,
      verifiedPercentage: 65,
    },
    {
      id: 'entity_5',
      name: 'BITS Pilani',
      type: 'college',
      logo: '🎓',
      averageRating: 4.4,
      totalReviews: 189,
      verifiedPercentage: 88,
    },
    {
      id: 'entity_6',
      name: 'Data Science Masterclass',
      type: 'course',
      logo: '📊',
      averageRating: 4.8,
      totalReviews: 2341,
      verifiedPercentage: 95,
    },
  ]
}

export function generateMockReviews(count: number = 20): Review[] {
  const entities = generateMockEntities()
  const reviews: Review[] = []
  
  for (let i = 0; i < count; i++) {
    const entity = entities[i % entities.length]
    const dimensions = getDimensionsForEntityType(entity.type)
    
    reviews.push({
      id: `review_${i + 1}`,
      entityId: entity.id,
      entity,
      userId: `user_${i + 1}`,
      userName: `User ${i + 1}`,
      userAvatar: undefined,
      verified: i % 3 === 0 ? 'verified' : 'unverified',
      credibilityScore: Math.floor(Math.random() * 40) + 60,
      rating: Math.floor(Math.random() * 2) + 3.5,
      dimensionRatings: dimensions.map(dim => ({
        dimension: dim,
        rating: Math.floor(Math.random() * 2) + 3.5,
      })),
      title: `Great experience at ${entity.name}`,
      content: `I had an amazing time at ${entity.name}. The overall experience was fantastic and I learned a lot. The facilities were good and the environment was very supportive. Would definitely recommend to others looking for similar opportunities.`,
      pros: ['Great learning environment', 'Supportive community', 'Good facilities'],
      cons: ['Can be expensive', 'Location could be better'],
      language: i % 5 === 0 ? 'hi' : 'en',
      dateRange: {
        from: '2020-01',
        to: '2024-05',
      },
      media: [],
      helpful: Math.floor(Math.random() * 500),
      comments: Math.floor(Math.random() * 100),
      isPremium: i % 7 === 0,
      createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      verificationDocs: i % 3 === 0 ? ['doc1.pdf'] : undefined,
    })
  }
  
  return reviews
}

export function useReviews() {
  const [reviews, setReviews] = useKV<Review[]>('reviews_data', generateMockReviews())
  const [userVotes, setUserVotes] = useKV<Record<string, 'up' | 'down'>>('review_votes', {})
  
  const voteHelpful = (reviewId: string, vote: 'up' | 'down') => {
    const currentVote = userVotes?.[reviewId]
    
    setReviews((current) =>
      (current || []).map((review) => {
        if (review.id !== reviewId) return review
        
        let newHelpful = review.helpful
        
        if (currentVote === 'up' && vote === 'down') {
          newHelpful -= 2
        } else if (currentVote === 'down' && vote === 'up') {
          newHelpful += 2
        } else if (!currentVote && vote === 'up') {
          newHelpful += 1
        } else if (!currentVote && vote === 'down') {
          newHelpful -= 1
        }
        
        return { ...review, helpful: newHelpful }
      })
    )
    
    setUserVotes((current) => ({
      ...(current || {}),
      [reviewId]: vote,
    }))
  }
  
  const submitReview = (reviewData: ReviewFormData) => {
    const entity = generateMockEntities().find(e => e.id === reviewData.entityId)
    if (!entity) return
    
    const newReview: Review = {
      id: `review_${Date.now()}`,
      entityId: reviewData.entityId,
      entity,
      userId: 'current_user',
      userName: 'You',
      userAvatar: undefined,
      verified: reviewData.verificationDocs && reviewData.verificationDocs.length > 0 ? 'pending' : 'unverified',
      credibilityScore: 75,
      rating: reviewData.rating,
      dimensionRatings: reviewData.dimensionRatings,
      title: reviewData.title,
      content: reviewData.content,
      pros: reviewData.pros,
      cons: reviewData.cons,
      language: 'en',
      dateRange: reviewData.dateRange,
      media: [],
      helpful: 0,
      comments: 0,
      isPremium: false,
      createdAt: new Date().toISOString(),
      verificationDocs: reviewData.verificationDocs ? ['pending_verification'] : undefined,
    }
    
    setReviews((current) => [newReview, ...(current || [])])
  }
  
  const filterReviews = (filters: ReviewFilters): Review[] => {
    let filtered = [...(reviews || [])]
    
    if (filters.entityTypes.length > 0) {
      filtered = filtered.filter(r => filters.entityTypes.includes(r.entity.type))
    }
    
    if (filters.minRating > 0) {
      filtered = filtered.filter(r => r.rating >= filters.minRating)
    }
    
    if (filters.verifiedOnly) {
      filtered = filtered.filter(r => r.verified === 'verified')
    }
    
    if (filters.language.length > 0) {
      filtered = filtered.filter(r => filters.language.includes(r.language))
    }
    
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      filtered = filtered.filter(r =>
        r.entity.name.toLowerCase().includes(query) ||
        r.title.toLowerCase().includes(query) ||
        r.content.toLowerCase().includes(query)
      )
    }
    
    switch (filters.sortBy) {
      case 'helpful':
        filtered.sort((a, b) => b.helpful - a.helpful)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'recent':
      default:
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }
    
    return filtered
  }
  
  return {
    reviews: reviews || [],
    voteHelpful,
    submitReview,
    filterReviews,
    userVotes: userVotes || {},
  }
}
