import { useKV } from '@github/spark/hooks'

export interface User {
  id: string
  email: string
  name: string
  userType: 'student' | 'professional' | 'entrepreneur'
  profileComplete: boolean
  createdAt: string
}

export interface AuthToken {
  token: string
  refreshToken: string
  expiresAt: number
}

export interface StudentProfile {
  educationLevel: string
  targetCollege: string
  examRank?: string
  city: string
  state: string
  language: string
}

export interface ProfessionalProfile {
  role: string
  company: string
  yearsOfExperience: number
  skills: string[]
  careerGoals: string
  linkedinUrl?: string
}

export interface EntrepreneurProfile {
  businessStage: 'idea' | 'started' | 'running'
  industry: string
  teamSize: string
  fundingStatus: string
  goals: string
}

export interface UserPreferences {
  interests: string[]
  preferredContent: 'video' | 'text' | 'audio'
  emailNotifications: boolean
}

export function generateToken(): AuthToken {
  const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const refreshToken = `refresh_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const expiresAt = Date.now() + (30 * 24 * 60 * 60 * 1000)
  
  return { token, refreshToken, expiresAt }
}

export function isTokenValid(authToken: AuthToken | null): boolean {
  if (!authToken) return false
  return Date.now() < authToken.expiresAt
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePhone(phone: string): boolean {
  const phoneRegex = /^[6-9]\d{9}$/
  return phoneRegex.test(phone)
}

export function calculatePasswordStrength(password: string): {
  strength: 'weak' | 'medium' | 'strong'
  score: number
} {
  let score = 0
  
  if (password.length >= 8) score += 25
  if (password.length >= 12) score += 15
  if (/[a-z]/.test(password)) score += 15
  if (/[A-Z]/.test(password)) score += 15
  if (/[0-9]/.test(password)) score += 15
  if (/[^a-zA-Z0-9]/.test(password)) score += 15
  
  let strength: 'weak' | 'medium' | 'strong' = 'weak'
  if (score >= 70) strength = 'strong'
  else if (score >= 50) strength = 'medium'
  
  return { strength, score }
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export function useAuth() {
  const [user, setUser] = useKV<User | null>('auth_user', null)
  const [authToken, setAuthToken] = useKV<AuthToken | null>('auth_token', null)
  
  const isAuthenticated = user !== null && isTokenValid(authToken || null)
  
  const signIn = async (email: string, password: string, rememberMe: boolean) => {
    const mockUser: User = {
      id: `user_${Date.now()}`,
      email,
      name: email.split('@')[0],
      userType: 'student',
      profileComplete: false,
      createdAt: new Date().toISOString(),
    }
    
    const token = generateToken()
    
    setUser(mockUser)
    setAuthToken(token)
    
    return mockUser
  }
  
  const signUp = async (email: string, password: string) => {
    const mockUser: User = {
      id: `user_${Date.now()}`,
      email,
      name: '',
      userType: 'student',
      profileComplete: false,
      createdAt: new Date().toISOString(),
    }
    
    const token = generateToken()
    
    setUser(mockUser)
    setAuthToken(token)
    
    return mockUser
  }
  
  const signOut = () => {
    setUser(null)
    setAuthToken(null)
  }
  
  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates })
    }
  }
  
  return {
    user,
    authToken,
    isAuthenticated,
    signIn,
    signUp,
    signOut,
    updateUser,
  }
}
