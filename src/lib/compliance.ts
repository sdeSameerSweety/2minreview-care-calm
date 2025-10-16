import { useKV } from '@github/spark/hooks'

export interface AgeVerification {
  dateOfBirth: string
  isMinor: boolean
  hasParentalConsent: boolean
  parentEmail?: string
  consentDate?: string
  verificationMethod?: 'self' | 'parental'
  nextVerificationDate?: string
}

export interface ConsentPreferences {
  essential: boolean
  functional: boolean
  analytics: boolean
  marketing: boolean
  lastUpdated: string
  version: string
}

export interface DataExportRequest {
  id: string
  userId: string
  requestedAt: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  downloadUrl?: string
  expiresAt?: string
}

export interface AccountDeletionRequest {
  id: string
  userId: string
  requestedAt: string
  scheduledDeletionDate: string
  reason: string
  reasonDetails?: string
  status: 'pending' | 'cancelled' | 'completed'
  confirmationPassword?: string
}

export interface PrivacyPolicyVersion {
  version: string
  effectiveDate: string
  content: string
  acceptedByUser: boolean
  acceptedAt?: string
}

export interface DataBreach {
  id: string
  discoveredAt: string
  notifiedAt?: string
  description: string
  affectedData: string[]
  remediationSteps: string[]
  severity: 'low' | 'medium' | 'high' | 'critical'
}

export interface UserDataPackage {
  profile: any
  reviews: any[]
  posts: any[]
  aiQueries: any[]
  subscriptions: any[]
  preferences: any
  activityLog: any[]
  exportedAt: string
}

export const CURRENT_PRIVACY_POLICY_VERSION = '1.0.0'
export const CURRENT_TERMS_VERSION = '1.0.0'
export const CURRENT_COOKIE_POLICY_VERSION = '1.0.0'

export const DATA_DELETION_GRACE_PERIOD_DAYS = 30
export const PARENT_CONSENT_VALIDITY_DAYS = 365

export function calculateAge(dateOfBirth: string): number {
  const dob = new Date(dateOfBirth)
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--
  }
  
  return age
}

export function isMinor(dateOfBirth: string): boolean {
  return calculateAge(dateOfBirth) < 18
}

export function generateParentConsentToken(): string {
  return `parent_consent_${Date.now()}_${Math.random().toString(36).substr(2, 12)}`
}

export function calculateNextVerificationDate(consentDate: string): string {
  const consent = new Date(consentDate)
  consent.setDate(consent.getDate() + PARENT_CONSENT_VALIDITY_DAYS)
  return consent.toISOString()
}

export function needsParentalConsentReverification(ageVerification: AgeVerification): boolean {
  if (!ageVerification.isMinor || !ageVerification.hasParentalConsent) return false
  if (!ageVerification.nextVerificationDate) return true
  
  return new Date() >= new Date(ageVerification.nextVerificationDate)
}

export function getDefaultConsentPreferences(): ConsentPreferences {
  return {
    essential: true,
    functional: true,
    analytics: true,
    marketing: false,
    lastUpdated: new Date().toISOString(),
    version: CURRENT_PRIVACY_POLICY_VERSION,
  }
}

export function generateDataExportId(): string {
  return `export_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function generateDeletionId(): string {
  return `deletion_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export function calculateScheduledDeletionDate(): string {
  const date = new Date()
  date.setDate(date.getDate() + DATA_DELETION_GRACE_PERIOD_DAYS)
  return date.toISOString()
}

export async function generateUserDataPackage(userId: string): Promise<UserDataPackage> {
  return {
    profile: {
      userId,
      email: 'user@example.com',
      name: 'User Name',
      createdAt: new Date().toISOString(),
    },
    reviews: [],
    posts: [],
    aiQueries: [],
    subscriptions: [],
    preferences: {},
    activityLog: [],
    exportedAt: new Date().toISOString(),
  }
}

export function validateDataMinimization(data: Record<string, any>): {
  isValid: boolean
  unnecessaryFields: string[]
  suggestions: string[]
} {
  const unnecessaryFields: string[] = []
  const suggestions: string[] = []
  
  const sensitiveFields = ['ssn', 'creditCard', 'passport', 'driversLicense']
  sensitiveFields.forEach(field => {
    if (field in data) {
      unnecessaryFields.push(field)
      suggestions.push(`Remove ${field} - not necessary for core functionality`)
    }
  })
  
  return {
    isValid: unnecessaryFields.length === 0,
    unnecessaryFields,
    suggestions,
  }
}

export function anonymizeUserData(data: any): any {
  return {
    ...data,
    email: 'anonymous@deleted.com',
    name: 'Deleted User',
    phone: null,
    dateOfBirth: null,
    personalInfo: null,
  }
}

export function useCompliance() {
  const [ageVerification, setAgeVerification] = useKV<AgeVerification | null>('compliance_age_verification', null)
  const [consentPreferences, setConsentPreferences] = useKV<ConsentPreferences>(
    'compliance_consent_preferences',
    getDefaultConsentPreferences()
  )
  const [consentBannerDismissed, setConsentBannerDismissed] = useKV<boolean>(
    'compliance_consent_banner_dismissed',
    false
  )
  const [dataExportRequests, setDataExportRequests] = useKV<DataExportRequest[]>(
    'compliance_data_export_requests',
    []
  )
  const [deletionRequest, setDeletionRequest] = useKV<AccountDeletionRequest | null>(
    'compliance_deletion_request',
    null
  )
  const [privacyPolicyAccepted, setPrivacyPolicyAccepted] = useKV<PrivacyPolicyVersion[]>(
    'compliance_privacy_policy_accepted',
    []
  )
  const [termsAccepted, setTermsAccepted] = useKV<PrivacyPolicyVersion[]>(
    'compliance_terms_accepted',
    []
  )
  
  const verifyAge = (dateOfBirth: string): AgeVerification => {
    const isUserMinor = isMinor(dateOfBirth)
    
    const verification: AgeVerification = {
      dateOfBirth,
      isMinor: isUserMinor,
      hasParentalConsent: false,
      verificationMethod: 'self',
    }
    
    setAgeVerification(verification)
    return verification
  }
  
  const requestParentalConsent = async (parentEmail: string) => {
    if (!ageVerification || !ageVerification.isMinor) {
      throw new Error('Parental consent only required for minors')
    }
    
    const token = generateParentConsentToken()
    
    setAgeVerification((current) => ({
      ...(current || {
        dateOfBirth: '',
        isMinor: true,
        hasParentalConsent: false,
      }),
      parentEmail,
    }))
    
    return token
  }
  
  const grantParentalConsent = (token: string) => {
    const consentDate = new Date().toISOString()
    const nextVerificationDate = calculateNextVerificationDate(consentDate)
    
    setAgeVerification((current) => ({
      ...(current || {
        dateOfBirth: '',
        isMinor: true,
        hasParentalConsent: false,
      }),
      hasParentalConsent: true,
      consentDate,
      nextVerificationDate,
      verificationMethod: 'parental',
    }))
  }
  
  const updateConsentPreferences = (preferences: Partial<ConsentPreferences>) => {
    setConsentPreferences((current) => ({
      ...(current || getDefaultConsentPreferences()),
      ...preferences,
      lastUpdated: new Date().toISOString(),
      version: CURRENT_PRIVACY_POLICY_VERSION,
    }))
  }
  
  const dismissConsentBanner = () => {
    setConsentBannerDismissed(true)
  }
  
  const requestDataExport = async (userId: string): Promise<DataExportRequest> => {
    const request: DataExportRequest = {
      id: generateDataExportId(),
      userId,
      requestedAt: new Date().toISOString(),
      status: 'pending',
    }
    
    setDataExportRequests((current) => [...(current || []), request])
    
    setTimeout(() => {
      setDataExportRequests((current) =>
        (current || []).map(r =>
          r.id === request.id
            ? {
                ...r,
                status: 'completed' as const,
                downloadUrl: `https://download.2minreview.com/exports/${r.id}.zip`,
                expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
              }
            : r
        )
      )
    }, 3000)
    
    return request
  }
  
  const requestAccountDeletion = async (
    userId: string,
    reason: string,
    reasonDetails: string,
    confirmationPassword: string
  ): Promise<AccountDeletionRequest> => {
    const request: AccountDeletionRequest = {
      id: generateDeletionId(),
      userId,
      requestedAt: new Date().toISOString(),
      scheduledDeletionDate: calculateScheduledDeletionDate(),
      reason,
      reasonDetails,
      status: 'pending',
      confirmationPassword,
    }
    
    setDeletionRequest(request)
    return request
  }
  
  const cancelAccountDeletion = () => {
    setDeletionRequest((current) =>
      current ? { ...current, status: 'cancelled' } : null
    )
  }
  
  const acceptPrivacyPolicy = (version: string) => {
    const acceptance: PrivacyPolicyVersion = {
      version,
      effectiveDate: new Date().toISOString(),
      content: '',
      acceptedByUser: true,
      acceptedAt: new Date().toISOString(),
    }
    
    setPrivacyPolicyAccepted((current) => [...(current || []), acceptance])
  }
  
  const acceptTerms = (version: string) => {
    const acceptance: PrivacyPolicyVersion = {
      version,
      effectiveDate: new Date().toISOString(),
      content: '',
      acceptedByUser: true,
      acceptedAt: new Date().toISOString(),
    }
    
    setTermsAccepted((current) => [...(current || []), acceptance])
  }
  
  const hasAcceptedCurrentPrivacyPolicy = (): boolean => {
    const accepted = privacyPolicyAccepted || []
    return accepted.some(p => p.version === CURRENT_PRIVACY_POLICY_VERSION && p.acceptedByUser)
  }
  
  const hasAcceptedCurrentTerms = (): boolean => {
    const accepted = termsAccepted || []
    return accepted.some(t => t.version === CURRENT_TERMS_VERSION && t.acceptedByUser)
  }
  
  return {
    ageVerification,
    consentPreferences: consentPreferences || getDefaultConsentPreferences(),
    consentBannerDismissed: consentBannerDismissed || false,
    dataExportRequests: dataExportRequests || [],
    deletionRequest,
    privacyPolicyAccepted: privacyPolicyAccepted || [],
    termsAccepted: termsAccepted || [],
    verifyAge,
    requestParentalConsent,
    grantParentalConsent,
    updateConsentPreferences,
    dismissConsentBanner,
    requestDataExport,
    requestAccountDeletion,
    cancelAccountDeletion,
    acceptPrivacyPolicy,
    acceptTerms,
    hasAcceptedCurrentPrivacyPolicy,
    hasAcceptedCurrentTerms,
    needsParentalConsentReverification: ageVerification
      ? needsParentalConsentReverification(ageVerification)
      : false,
  }
}
