# API Documentation

This document describes the API structure and patterns used in 2minreview.

## Overview

2minreview uses a client-side architecture with persistent storage through Spark KV. This document outlines the data structures, patterns, and mock API responses used throughout the application.

## Table of Contents

- [Data Models](#data-models)
- [Storage Patterns](#storage-patterns)
- [Mock Data](#mock-data)
- [Error Handling](#error-handling)
- [Rate Limiting](#rate-limiting)

## Data Models

### User

```typescript
interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  bio?: string
  location?: string
  educationLevel?: 'high-school' | 'undergraduate' | 'graduate' | 'postgraduate'
  interests?: string[]
  createdAt: string
  verified: boolean
  premiumTier?: 'free' | 'pro' | 'premium'
  premiumExpiresAt?: string
}
```

### Review

```typescript
interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  collegeId: string
  collegeName: string
  course?: string
  rating: number
  title?: string
  content: string
  pros?: string[]
  cons?: string[]
  tags?: string[]
  verified: boolean
  status: 'pending' | 'approved' | 'rejected'
  likes: number
  dislikes: number
  helpful: number
  createdAt: string
  updatedAt: string
  moderatorNotes?: string
}
```

### College

```typescript
interface College {
  id: string
  name: string
  shortName?: string
  logo?: string
  type: 'university' | 'college' | 'institute'
  category: 'engineering' | 'medical' | 'management' | 'arts' | 'science' | 'law' | 'other'
  location: {
    city: string
    state: string
    country: string
  }
  established?: number
  affiliation?: string
  accreditation?: string[]
  ranking?: {
    nirf?: number
    overall?: number
  }
  courses?: Course[]
  stats: {
    totalReviews: number
    averageRating: number
    ratingDistribution: {
      5: number
      4: number
      3: number
      2: number
      1: number
    }
  }
  contact?: {
    website?: string
    email?: string
    phone?: string
  }
}
```

### Course

```typescript
interface Course {
  id: string
  name: string
  degree: 'BTech' | 'MTech' | 'MBA' | 'MBBS' | 'BA' | 'BSc' | 'MA' | 'MSc' | 'PhD' | 'Other'
  specialization?: string
  duration: number
  fees?: {
    amount: number
    currency: string
    period: 'total' | 'annual' | 'semester'
  }
  eligibility?: string
  seats?: number
  placement?: {
    averagePackage?: number
    highestPackage?: number
    placementRate?: number
  }
}
```

### StudyCircle

```typescript
interface StudyCircle {
  id: string
  name: string
  description: string
  category: string
  avatar?: string
  coverImage?: string
  privacy: 'public' | 'private' | 'secret'
  ownerId: string
  memberCount: number
  members?: CircleMember[]
  createdAt: string
  lastActivity: string
  rules?: string[]
}

interface CircleMember {
  userId: string
  userName: string
  userAvatar?: string
  role: 'owner' | 'moderator' | 'member'
  joinedAt: string
}
```

### Notification

```typescript
interface Notification {
  id: string
  userId: string
  type: 'review_approved' | 'review_rejected' | 'review_liked' | 'comment' | 'circle_invite' | 'system'
  title: string
  message: string
  icon?: string
  link?: string
  read: boolean
  createdAt: string
  data?: Record<string, any>
}
```

### AIConversation

```typescript
interface AIMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
}

interface AIConversation {
  id: string
  userId: string
  title?: string
  messages: AIMessage[]
  createdAt: string
  updatedAt: string
}
```

## Storage Patterns

### Using Spark KV

All persistent data uses the Spark KV system:

```typescript
import { useKV } from '@github/spark/hooks'

// User preferences
const [preferences, setPreferences] = useKV('user_preferences', {
  theme: 'light',
  language: 'en',
  notifications: true,
})

// User reviews
const [reviews, setReviews] = useKV<Review[]>('user_reviews', [])

// Favorites
const [favorites, setFavorites] = useKV<string[]>('favorite_colleges', [])
```

### Key Naming Conventions

```typescript
// User-specific data
'user_profile'
'user_reviews'
'user_favorites'
'user_notifications'
'user_preferences'
'user_circles'

// App state
'auth_token'
'onboarding_completed'
'last_sync_time'
'feature_flags'

// Cache data
'colleges_cache'
'reviews_cache_${collegeId}'
'search_history'
```

### CRUD Operations

#### Create
```typescript
const [reviews, setReviews] = useKV<Review[]>('user_reviews', [])

function addReview(newReview: Review) {
  setReviews(current => [...current, newReview])
}
```

#### Read
```typescript
const [reviews] = useKV<Review[]>('user_reviews', [])

// Reviews are automatically loaded and kept in sync
```

#### Update
```typescript
const [reviews, setReviews] = useKV<Review[]>('user_reviews', [])

function updateReview(id: string, updates: Partial<Review>) {
  setReviews(current =>
    current.map(review =>
      review.id === id ? { ...review, ...updates } : review
    )
  )
}
```

#### Delete
```typescript
const [reviews, setReviews] = useKV<Review[]>('user_reviews', [])

function deleteReview(id: string) {
  setReviews(current => current.filter(review => review.id !== id))
}

// Or delete entire key
const [reviews, setReviews, deleteReviews] = useKV<Review[]>('user_reviews', [])
deleteReviews()
```

## Mock Data

### Mock Colleges

```typescript
export const mockColleges: College[] = [
  {
    id: 'iit-delhi',
    name: 'Indian Institute of Technology Delhi',
    shortName: 'IIT Delhi',
    type: 'institute',
    category: 'engineering',
    location: {
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
    },
    established: 1961,
    ranking: {
      nirf: 2,
      overall: 98,
    },
    stats: {
      totalReviews: 1250,
      averageRating: 4.7,
      ratingDistribution: {
        5: 750,
        4: 350,
        3: 100,
        2: 30,
        1: 20,
      },
    },
  },
  // ... more colleges
]
```

### Mock Reviews

```typescript
export function generateMockReviews(count: number): Review[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `review-${i + 1}`,
    userId: `user-${Math.floor(Math.random() * 100)}`,
    userName: faker.name.fullName(),
    collegeId: 'iit-delhi',
    collegeName: 'IIT Delhi',
    course: 'Computer Science',
    rating: Math.floor(Math.random() * 2) + 4,
    content: faker.lorem.paragraph(),
    verified: Math.random() > 0.3,
    status: 'approved',
    likes: Math.floor(Math.random() * 100),
    helpful: Math.floor(Math.random() * 50),
    createdAt: faker.date.past().toISOString(),
    updatedAt: faker.date.recent().toISOString(),
  }))
}
```

### Mock API Responses

```typescript
// Success response
{
  success: true,
  data: {
    // Response data
  },
  message: 'Operation completed successfully'
}

// Error response
{
  success: false,
  error: {
    code: 'VALIDATION_ERROR',
    message: 'Invalid input provided',
    details: {
      field: 'email',
      issue: 'Invalid email format'
    }
  }
}

// Paginated response
{
  success: true,
  data: {
    items: [...],
    pagination: {
      page: 1,
      pageSize: 20,
      totalPages: 10,
      totalItems: 200
    }
  }
}
```

## Error Handling

### Error Types

```typescript
type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'AUTHENTICATION_ERROR'
  | 'AUTHORIZATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMIT_EXCEEDED'
  | 'SERVER_ERROR'
  | 'NETWORK_ERROR'

interface APIError {
  code: ErrorCode
  message: string
  details?: Record<string, any>
  timestamp: string
}
```

### Error Handling Pattern

```typescript
async function fetchData() {
  try {
    const data = await apiCall()
    return { success: true, data }
  } catch (error) {
    if (error instanceof ValidationError) {
      return {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: error.message,
          details: error.details,
        },
      }
    }
    
    return {
      success: false,
      error: {
        code: 'SERVER_ERROR',
        message: 'An unexpected error occurred',
      },
    }
  }
}
```

## Rate Limiting

### Client-Side Rate Limiting

```typescript
interface RateLimitConfig {
  maxRequests: number
  windowMs: number
}

const RATE_LIMITS: Record<string, RateLimitConfig> = {
  // AI Assistant
  ai_query: {
    maxRequests: 20,
    windowMs: 60 * 60 * 1000, // 1 hour
  },
  
  // Review submission
  submit_review: {
    maxRequests: 5,
    windowMs: 24 * 60 * 60 * 1000, // 24 hours
  },
  
  // Search
  search: {
    maxRequests: 100,
    windowMs: 60 * 1000, // 1 minute
  },
}
```

### Usage Limits by Tier

```typescript
const TIER_LIMITS = {
  free: {
    reviewsPerMonth: 5,
    aiQueriesPerDay: 5,
    studyCircles: 2,
  },
  pro: {
    reviewsPerMonth: 20,
    aiQueriesPerDay: 50,
    studyCircles: 10,
  },
  premium: {
    reviewsPerMonth: Infinity,
    aiQueriesPerDay: 200,
    studyCircles: Infinity,
  },
}
```

## Validation

### Input Validation

```typescript
import { z } from 'zod'

// Review schema
export const reviewSchema = z.object({
  collegeName: z.string().min(3).max(200),
  course: z.string().optional(),
  rating: z.number().min(1).max(5),
  title: z.string().min(10).max(100).optional(),
  content: z.string().min(50).max(5000),
  pros: z.array(z.string()).max(10).optional(),
  cons: z.array(z.string()).max(10).optional(),
  tags: z.array(z.string()).max(10).optional(),
})

// User profile schema
export const userProfileSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^[6-9]\d{9}$/).optional(),
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  educationLevel: z.enum(['high-school', 'undergraduate', 'graduate', 'postgraduate']).optional(),
})
```

### Sanitization

```typescript
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
}

export function sanitizeReview(review: Partial<Review>): Partial<Review> {
  return {
    ...review,
    title: review.title ? sanitizeInput(review.title) : undefined,
    content: review.content ? sanitizeInput(review.content) : '',
    pros: review.pros?.map(sanitizeInput),
    cons: review.cons?.map(sanitizeInput),
  }
}
```

## Security

### Content Security

```typescript
// XSS Prevention
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }
  return text.replace(/[&<>"']/g, m => map[m])
}

// SQL Injection Prevention (for future API integration)
// Use parameterized queries, never string concatenation

// CSRF Protection
// Include CSRF tokens in state-changing operations
```

### Data Privacy

```typescript
// Personal data should be encrypted
// PII should never be logged
// User data should be exportable
// Data deletion should be permanent
```

## Future API Integration

When integrating with a real backend API:

### Authentication

```typescript
// Login
POST /api/auth/login
Body: { email, password }
Response: { token, refreshToken, user }

// Refresh token
POST /api/auth/refresh
Body: { refreshToken }
Response: { token }

// Logout
POST /api/auth/logout
Headers: Authorization: Bearer <token>
```

### Reviews

```typescript
// List reviews
GET /api/reviews?collegeId=xxx&page=1&limit=20
Response: { items, pagination }

// Create review
POST /api/reviews
Headers: Authorization: Bearer <token>
Body: Review object

// Update review
PUT /api/reviews/:id
Headers: Authorization: Bearer <token>
Body: Partial<Review>

// Delete review
DELETE /api/reviews/:id
Headers: Authorization: Bearer <token>
```

### Search

```typescript
// Search colleges
GET /api/search/colleges?q=IIT&category=engineering&city=delhi
Response: { results, filters, pagination }

// Autocomplete
GET /api/search/suggestions?q=IIT
Response: { suggestions: string[] }
```

## Resources

- [Spark KV Documentation](https://github.com/github/spark)
- [Zod Validation](https://zod.dev/)
- [TypeScript Best Practices](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
