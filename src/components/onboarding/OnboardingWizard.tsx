import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { UserTypeSelection } from './UserTypeSelection'
import { ProfileSetup } from './ProfileSetup'
import { InterestsPreferences } from './InterestsPreferences'
import { WelcomeScreen } from './WelcomeScreen'
import { StudentProfile, ProfessionalProfile, EntrepreneurProfile, UserPreferences } from '@/lib/auth'

interface OnboardingWizardProps {
  onComplete: (data: OnboardingData) => void
}

export interface OnboardingData {
  userType: 'student' | 'professional' | 'entrepreneur'
  profile: StudentProfile | ProfessionalProfile | EntrepreneurProfile
  preferences: UserPreferences
  userName: string
}

type Step = 1 | 2 | 3 | 4

export function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [userType, setUserType] = useState<'student' | 'professional' | 'entrepreneur'>('student')
  const [profile, setProfile] = useState<StudentProfile | ProfessionalProfile | EntrepreneurProfile | null>(null)
  const [preferences, setPreferences] = useState<UserPreferences | null>(null)
  const [userName, setUserName] = useState('')

  const progress = (currentStep / 4) * 100

  const handleUserTypeSelect = (type: 'student' | 'professional' | 'entrepreneur') => {
    setUserType(type)
    setCurrentStep(2)
  }

  const handleProfileComplete = (profileData: StudentProfile | ProfessionalProfile | EntrepreneurProfile) => {
    setProfile(profileData)
    
    if ('educationLevel' in profileData) {
      setUserName((profileData as any).name || '')
    } else if ('role' in profileData) {
      setUserName((profileData as any).name || '')
    } else if ('businessStage' in profileData) {
      setUserName((profileData as any).name || '')
    }
    
    setCurrentStep(3)
  }

  const handleProfileSkip = () => {
    setCurrentStep(3)
  }

  const handlePreferencesComplete = (preferencesData: UserPreferences) => {
    setPreferences(preferencesData)
    setCurrentStep(4)
  }

  const handlePreferencesSkip = () => {
    setPreferences({
      interests: [],
      preferredContent: 'video',
      emailNotifications: true,
    })
    setCurrentStep(4)
  }

  const handleWelcomeComplete = () => {
    onComplete({
      userType,
      profile: profile || getDefaultProfile(userType),
      preferences: preferences || {
        interests: [],
        preferredContent: 'video',
        emailNotifications: true,
      },
      userName: userName || 'User',
    })
  }

  const handleTakeTour = () => {
    console.log('Starting tour...')
    handleWelcomeComplete()
  }

  const getDefaultProfile = (type: 'student' | 'professional' | 'entrepreneur') => {
    if (type === 'student') {
      return {
        educationLevel: '',
        targetCollege: '',
        city: '',
        state: '',
        language: 'english',
      } as StudentProfile
    } else if (type === 'professional') {
      return {
        role: '',
        company: '',
        yearsOfExperience: 0,
        skills: [],
        careerGoals: '',
      } as ProfessionalProfile
    } else {
      return {
        businessStage: 'idea' as const,
        industry: '',
        teamSize: '',
        fundingStatus: '',
        goals: '',
      } as EntrepreneurProfile
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Step {currentStep} of 4</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </motion.div>

        <Card className="shadow-xl">
          <CardContent className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <UserTypeSelection onSelect={handleUserTypeSelect} />
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProfileSetup
                    userType={userType}
                    onComplete={handleProfileComplete}
                    onSkip={handleProfileSkip}
                  />
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <InterestsPreferences
                    onComplete={handlePreferencesComplete}
                    onSkip={handlePreferencesSkip}
                  />
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <WelcomeScreen
                    userName={userName || 'there'}
                    onComplete={handleWelcomeComplete}
                    onTakeTour={handleTakeTour}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
