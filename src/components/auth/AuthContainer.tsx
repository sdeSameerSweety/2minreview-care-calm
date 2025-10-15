import { useState } from 'react'
import { SignInPage } from './SignInPage'
import { SignUpPage } from './SignUpPage'
import { ForgotPasswordFlow } from './ForgotPasswordFlow'
import { OnboardingWizard, OnboardingData } from '../onboarding/OnboardingWizard'
import { useAuth } from '@/lib/auth'
import { toast } from 'sonner'

type AuthView = 'signin' | 'signup' | 'forgot-password' | 'onboarding'

interface AuthContainerProps {
  onAuthComplete: () => void
}

export function AuthContainer({ onAuthComplete }: AuthContainerProps) {
  const [view, setView] = useState<AuthView>('signin')
  const { signIn, signUp, updateUser } = useAuth()

  const handleSignIn = async (email: string, password: string, rememberMe: boolean) => {
    try {
      const user = await signIn(email, password, rememberMe)
      
      if (user.profileComplete) {
        toast.success('Welcome back!')
        onAuthComplete()
      } else {
        toast.success('Signed in successfully')
        setView('onboarding')
      }
    } catch (error) {
      toast.error('Invalid credentials. Please try again.')
    }
  }

  const handleSignUp = async (email: string, password: string) => {
    try {
      await signUp(email, password)
      toast.success('Account created successfully!')
      setView('onboarding')
    } catch (error) {
      toast.error('Failed to create account. Please try again.')
    }
  }

  const handleForgotPasswordComplete = () => {
    toast.success('Password reset successfully!')
    setView('signin')
  }

  const handleOnboardingComplete = (data: OnboardingData) => {
    updateUser({
      name: data.userName,
      userType: data.userType,
      profileComplete: true,
    })
    
    toast.success(`Welcome to 2minreview, ${data.userName}!`)
    onAuthComplete()
  }

  if (view === 'signin') {
    return (
      <SignInPage
        onSignIn={handleSignIn}
        onSwitchToSignUp={() => setView('signup')}
        onForgotPassword={() => setView('forgot-password')}
      />
    )
  }

  if (view === 'signup') {
    return (
      <SignUpPage
        onSignUp={handleSignUp}
        onSwitchToSignIn={() => setView('signin')}
      />
    )
  }

  if (view === 'forgot-password') {
    return (
      <ForgotPasswordFlow
        onComplete={handleForgotPasswordComplete}
        onBack={() => setView('signin')}
      />
    )
  }

  if (view === 'onboarding') {
    return <OnboardingWizard onComplete={handleOnboardingComplete} />
  }

  return null
}
