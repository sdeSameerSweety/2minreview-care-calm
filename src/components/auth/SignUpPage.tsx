import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Eye, EyeSlash, GoogleLogo, LinkedinLogo } from '@phosphor-icons/react'
import { validateEmail, validatePhone, calculatePasswordStrength } from '@/lib/auth'
import { cn } from '@/lib/utils'

interface SignUpPageProps {
  onSignUp: (email: string, password: string) => void
  onSwitchToSignIn: () => void
}

export function SignUpPage({ onSignUp, onSwitchToSignIn }: SignUpPageProps) {
  const [emailOrPhone, setEmailOrPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [ageVerified, setAgeVerified] = useState(false)
  const [showTermsModal, setShowTermsModal] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  
  const passwordStrength = password ? calculatePasswordStrength(password) : null

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!emailOrPhone) {
      newErrors.emailOrPhone = 'Email or phone is required'
    } else if (!validateEmail(emailOrPhone) && !validatePhone(emailOrPhone)) {
      newErrors.emailOrPhone = 'Please enter a valid email or 10-digit phone number'
    }
    
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions'
    }
    
    if (!ageVerified) {
      newErrors.age = 'Age verification is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSignUp(emailOrPhone, password)
    }
  }

  const handleSocialLogin = (provider: 'google' | 'linkedin') => {
    console.log(`${provider} login clicked`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-xl">
          <CardHeader className="space-y-2 text-center">
            <CardTitle className="text-2xl font-bold">Create Your Account</CardTitle>
            <CardDescription>
              Join thousands of students, professionals & entrepreneurs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-or-phone">Email or Phone Number</Label>
                <Input
                  id="email-or-phone"
                  type="text"
                  placeholder="your@email.com or 9876543210"
                  value={emailOrPhone}
                  onChange={(e) => {
                    setEmailOrPhone(e.target.value)
                    if (errors.emailOrPhone) {
                      setErrors({ ...errors, emailOrPhone: '' })
                    }
                  }}
                  className={cn(errors.emailOrPhone && 'border-destructive')}
                />
                {errors.emailOrPhone && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-destructive"
                  >
                    {errors.emailOrPhone}
                  </motion.p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) {
                        setErrors({ ...errors, password: '' })
                      }
                    }}
                    className={cn(errors.password && 'border-destructive')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeSlash size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-destructive"
                  >
                    {errors.password}
                  </motion.p>
                )}
                
                {passwordStrength && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-1"
                  >
                    <Progress
                      value={passwordStrength.score}
                      className={cn(
                        'h-2',
                        passwordStrength.strength === 'weak' && '[&>div]:bg-destructive',
                        passwordStrength.strength === 'medium' && '[&>div]:bg-secondary',
                        passwordStrength.strength === 'strong' && '[&>div]:bg-success'
                      )}
                    />
                    <p className="text-xs text-muted-foreground">
                      Password strength: <span className="font-medium capitalize">{passwordStrength.strength}</span>
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Checkbox
                    id="terms"
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => {
                      setAgreedToTerms(checked as boolean)
                      if (errors.terms) {
                        setErrors({ ...errors, terms: '' })
                      }
                    }}
                  />
                  <label htmlFor="terms" className="text-sm leading-tight">
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => setShowTermsModal(true)}
                      className="text-primary hover:underline font-medium"
                    >
                      Terms & Conditions
                    </button>{' '}
                    and Privacy Policy
                  </label>
                </div>
                {errors.terms && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-destructive"
                  >
                    {errors.terms}
                  </motion.p>
                )}

                <div className="flex items-start gap-2">
                  <Checkbox
                    id="age"
                    checked={ageVerified}
                    onCheckedChange={(checked) => {
                      setAgeVerified(checked as boolean)
                      if (errors.age) {
                        setErrors({ ...errors, age: '' })
                      }
                    }}
                  />
                  <label htmlFor="age" className="text-sm leading-tight">
                    I confirm I am 18+ years old or have parental consent
                  </label>
                </div>
                {errors.age && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-destructive"
                  >
                    {errors.age}
                  </motion.p>
                )}
              </div>

              <Button type="submit" className="w-full" size="lg">
                Sign Up
              </Button>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin('google')}
                  className="w-full"
                >
                  <GoogleLogo className="mr-2" size={20} />
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin('linkedin')}
                  className="w-full"
                >
                  <LinkedinLogo className="mr-2" size={20} />
                  LinkedIn
                </Button>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <button
                type="button"
                onClick={onSwitchToSignIn}
                className="text-primary hover:underline font-medium"
              >
                Sign In
              </button>
            </p>
          </CardContent>
        </Card>
      </motion.div>

      <Dialog open={showTermsModal} onOpenChange={setShowTermsModal}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Terms & Conditions</DialogTitle>
            <DialogDescription>
              Please read our terms and conditions carefully
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm">
            <p>
              Welcome to 2minreview. By creating an account, you agree to the following terms:
            </p>
            <h3 className="font-semibold">1. Account Registration</h3>
            <p>
              You must provide accurate and complete information when creating your account. You are responsible for maintaining the security of your account credentials.
            </p>
            <h3 className="font-semibold">2. User Conduct</h3>
            <p>
              You agree to use the platform responsibly and not post fake reviews, engage in harassment, or violate any applicable laws.
            </p>
            <h3 className="font-semibold">3. Privacy</h3>
            <p>
              Your personal data will be handled according to our Privacy Policy. We collect and use your information to provide and improve our services.
            </p>
            <h3 className="font-semibold">4. Content</h3>
            <p>
              You retain ownership of content you post, but grant us a license to use it on our platform. You are responsible for the accuracy of your reviews and posts.
            </p>
          </div>
          <Button onClick={() => setShowTermsModal(false)} className="w-full">
            I Understand
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  )
}
