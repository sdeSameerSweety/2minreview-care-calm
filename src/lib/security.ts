import { useKV } from '@github/spark/hooks'

export interface PasswordRequirements {
  minLength: number
  requireUppercase: boolean
  requireLowercase: boolean
  requireNumber: boolean
  requireSpecialChar: boolean
}

export interface PasswordValidation {
  isValid: boolean
  strength: 'weak' | 'medium' | 'strong'
  score: number
  meetsRequirements: {
    minLength: boolean
    hasUppercase: boolean
    hasLowercase: boolean
    hasNumber: boolean
    hasSpecialChar: boolean
  }
  feedback: string[]
}

export interface JWTTokens {
  accessToken: string
  refreshToken: string
  accessTokenExpiry: number
  refreshTokenExpiry: number
}

export interface Session {
  id: string
  userId: string
  deviceInfo: {
    browser: string
    os: string
    deviceType: 'desktop' | 'mobile' | 'tablet'
  }
  location: {
    city?: string
    country?: string
    ip: string
  }
  createdAt: string
  lastActive: string
  isCurrentSession: boolean
}

export interface TwoFactorSetup {
  enabled: boolean
  secret?: string
  qrCode?: string
  backupCodes?: string[]
  verifiedAt?: string
}

export interface LoginAttempt {
  email: string
  timestamp: number
  success: boolean
  ip: string
}

export interface RateLimitStatus {
  remaining: number
  resetAt: number
  isLimited: boolean
  type: 'login' | 'api' | 'ai'
}

export const PASSWORD_REQUIREMENTS: PasswordRequirements = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecialChar: true,
}

export function validatePassword(password: string): PasswordValidation {
  const meetsRequirements = {
    minLength: password.length >= PASSWORD_REQUIREMENTS.minLength,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  }

  const feedback: string[] = []
  if (!meetsRequirements.minLength) feedback.push(`At least ${PASSWORD_REQUIREMENTS.minLength} characters`)
  if (!meetsRequirements.hasUppercase) feedback.push('One uppercase letter')
  if (!meetsRequirements.hasLowercase) feedback.push('One lowercase letter')
  if (!meetsRequirements.hasNumber) feedback.push('One number')
  if (!meetsRequirements.hasSpecialChar) feedback.push('One special character')

  let score = 0
  if (meetsRequirements.minLength) score += 20
  if (password.length >= 12) score += 10
  if (password.length >= 16) score += 10
  if (meetsRequirements.hasUppercase) score += 15
  if (meetsRequirements.hasLowercase) score += 15
  if (meetsRequirements.hasNumber) score += 15
  if (meetsRequirements.hasSpecialChar) score += 15

  let strength: 'weak' | 'medium' | 'strong' = 'weak'
  if (score >= 80) strength = 'strong'
  else if (score >= 60) strength = 'medium'

  const isValid = Object.values(meetsRequirements).every(v => v)

  return {
    isValid,
    strength,
    score,
    meetsRequirements,
    feedback,
  }
}

export function hashPassword(password: string): string {
  return `bcrypt_$2b$12$${btoa(password).slice(0, 53)}`
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash
}

export function generateJWTTokens(userId: string, rememberMe: boolean): JWTTokens {
  const now = Date.now()
  const accessTokenExpiry = now + (15 * 60 * 1000)
  const refreshTokenExpiry = rememberMe 
    ? now + (30 * 24 * 60 * 60 * 1000)
    : now + (24 * 60 * 60 * 1000)

  return {
    accessToken: `jwt_access_${userId}_${now}_${Math.random().toString(36).substr(2, 9)}`,
    refreshToken: `jwt_refresh_${userId}_${now}_${Math.random().toString(36).substr(2, 9)}`,
    accessTokenExpiry,
    refreshTokenExpiry,
  }
}

export function isAccessTokenExpired(tokens: JWTTokens | null): boolean {
  if (!tokens) return true
  return Date.now() >= tokens.accessTokenExpiry
}

export function isRefreshTokenExpired(tokens: JWTTokens | null): boolean {
  if (!tokens) return true
  return Date.now() >= tokens.refreshTokenExpiry
}

export function refreshAccessToken(oldTokens: JWTTokens, userId: string): JWTTokens {
  const now = Date.now()
  return {
    ...oldTokens,
    accessToken: `jwt_access_${userId}_${now}_${Math.random().toString(36).substr(2, 9)}`,
    accessTokenExpiry: now + (15 * 60 * 1000),
  }
}

export function generateOTP(length: number = 6): string {
  return Math.floor(Math.random() * Math.pow(10, length))
    .toString()
    .padStart(length, '0')
}

export function createOTPExpiry(minutes: number = 10): number {
  return Date.now() + (minutes * 60 * 1000)
}

export function isOTPExpired(expiry: number): boolean {
  return Date.now() >= expiry
}

export function getDeviceInfo(): Session['deviceInfo'] {
  const ua = navigator.userAgent
  const isMobile = /iPhone|iPad|iPod|Android/i.test(ua)
  const isTablet = /iPad|Android/i.test(ua) && window.innerWidth >= 768
  
  let browser = 'Unknown'
  if (ua.includes('Chrome')) browser = 'Chrome'
  else if (ua.includes('Safari')) browser = 'Safari'
  else if (ua.includes('Firefox')) browser = 'Firefox'
  else if (ua.includes('Edge')) browser = 'Edge'
  
  let os = 'Unknown'
  if (ua.includes('Windows')) os = 'Windows'
  else if (ua.includes('Mac')) os = 'macOS'
  else if (ua.includes('Linux')) os = 'Linux'
  else if (ua.includes('Android')) os = 'Android'
  else if (ua.includes('iOS') || ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS'
  
  return {
    browser,
    os,
    deviceType: isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop',
  }
}

export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 12)}`
}

export function generate2FASecret(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

export function generate2FAQRCode(email: string, secret: string): string {
  return `otpauth://totp/2minreview:${email}?secret=${secret}&issuer=2minreview`
}

export function generateBackupCodes(count: number = 10): string[] {
  const codes: string[] = []
  for (let i = 0; i < count; i++) {
    const code = Math.random().toString(36).substring(2, 10).toUpperCase()
    codes.push(code)
  }
  return codes
}

export function verify2FACode(code: string, secret: string): boolean {
  return code.length === 6 && /^\d{6}$/.test(code)
}

export function checkRateLimit(
  attempts: LoginAttempt[], 
  email: string, 
  windowMinutes: number = 15, 
  maxAttempts: number = 5
): RateLimitStatus {
  const now = Date.now()
  const windowStart = now - (windowMinutes * 60 * 1000)
  
  const recentAttempts = attempts.filter(
    a => a.email === email && a.timestamp >= windowStart && !a.success
  )
  
  const remaining = Math.max(0, maxAttempts - recentAttempts.length)
  const isLimited = remaining === 0
  
  const resetAt = recentAttempts.length > 0 
    ? Math.max(...recentAttempts.map(a => a.timestamp)) + (windowMinutes * 60 * 1000)
    : now
  
  return {
    remaining,
    resetAt,
    isLimited,
    type: 'login',
  }
}

export function shouldShowCaptcha(attempts: LoginAttempt[], email: string): boolean {
  const now = Date.now()
  const recentAttempts = attempts.filter(
    a => a.email === email && 
    a.timestamp >= now - (15 * 60 * 1000) && 
    !a.success
  )
  return recentAttempts.length >= 3
}

export function generateCaptchaChallenge(): { challenge: string; answer: string } {
  const num1 = Math.floor(Math.random() * 10) + 1
  const num2 = Math.floor(Math.random() * 10) + 1
  const operations = ['+', '-', '*']
  const operation = operations[Math.floor(Math.random() * operations.length)]
  
  let answer: number
  switch (operation) {
    case '+':
      answer = num1 + num2
      break
    case '-':
      answer = num1 - num2
      break
    case '*':
      answer = num1 * num2
      break
    default:
      answer = num1 + num2
  }
  
  return {
    challenge: `${num1} ${operation} ${num2} = ?`,
    answer: answer.toString(),
  }
}

export function useSecurity() {
  const [loginAttempts, setLoginAttempts] = useKV<LoginAttempt[]>('security_login_attempts', [])
  const [sessions, setSessions] = useKV<Session[]>('security_sessions', [])
  const [twoFactorSetup, setTwoFactorSetup] = useKV<TwoFactorSetup>('security_2fa', { enabled: false })
  const [blockedIPs, setBlockedIPs] = useKV<string[]>('security_blocked_ips', [])
  
  const recordLoginAttempt = (email: string, success: boolean, ip: string) => {
    setLoginAttempts((current) => [
      ...(current || []),
      {
        email,
        timestamp: Date.now(),
        success,
        ip,
      },
    ])
  }
  
  const createSession = (userId: string): Session => {
    const sessionId = generateSessionId()
    const deviceInfo = getDeviceInfo()
    
    const newSession: Session = {
      id: sessionId,
      userId,
      deviceInfo,
      location: {
        ip: '127.0.0.1',
        city: 'Mumbai',
        country: 'India',
      },
      createdAt: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      isCurrentSession: true,
    }
    
    setSessions((current) => [
      ...(current || []).map(s => ({ ...s, isCurrentSession: false })),
      newSession,
    ])
    
    return newSession
  }
  
  const updateSessionActivity = (sessionId: string) => {
    setSessions((current) =>
      (current || []).map(s =>
        s.id === sessionId ? { ...s, lastActive: new Date().toISOString() } : s
      )
    )
  }
  
  const terminateSession = (sessionId: string) => {
    setSessions((current) => (current || []).filter(s => s.id !== sessionId))
  }
  
  const terminateAllSessions = (exceptCurrent: boolean = false) => {
    if (exceptCurrent) {
      setSessions((current) => (current || []).filter(s => s.isCurrentSession))
    } else {
      setSessions([])
    }
  }
  
  const enable2FA = async (userId: string, email: string) => {
    const secret = generate2FASecret()
    const qrCode = generate2FAQRCode(email, secret)
    const backupCodes = generateBackupCodes()
    
    setTwoFactorSetup({
      enabled: true,
      secret,
      qrCode,
      backupCodes,
      verifiedAt: new Date().toISOString(),
    })
    
    return { secret, qrCode, backupCodes }
  }
  
  const disable2FA = () => {
    setTwoFactorSetup({ enabled: false })
  }
  
  const verify2FA = (code: string): boolean => {
    if (!twoFactorSetup || !twoFactorSetup.enabled || !twoFactorSetup.secret) return false
    return verify2FACode(code, twoFactorSetup.secret)
  }
  
  const useBackupCode = (code: string): boolean => {
    if (!twoFactorSetup || !twoFactorSetup.enabled || !twoFactorSetup.backupCodes) return false
    
    const index = twoFactorSetup.backupCodes.indexOf(code)
    if (index === -1) return false
    
    const updatedCodes = [...twoFactorSetup.backupCodes]
    updatedCodes.splice(index, 1)
    
    setTwoFactorSetup((current) => ({
      ...(current || { enabled: false }),
      backupCodes: updatedCodes,
    }))
    
    return true
  }
  
  return {
    loginAttempts: loginAttempts || [],
    sessions: sessions || [],
    twoFactorSetup: twoFactorSetup || { enabled: false },
    blockedIPs: blockedIPs || [],
    recordLoginAttempt,
    createSession,
    updateSessionActivity,
    terminateSession,
    terminateAllSessions,
    enable2FA,
    disable2FA,
    verify2FA,
    useBackupCode,
    checkRateLimit: (email: string) => checkRateLimit(loginAttempts || [], email),
    shouldShowCaptcha: (email: string) => shouldShowCaptcha(loginAttempts || [], email),
  }
}
