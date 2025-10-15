import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Eye, EyeSlash, CheckCircle } from '@phosphor-icons/react'
import { validateEmail, validatePhone, generateOTP, calculatePasswordStrength } from '@/lib/auth'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

interface ForgotPasswordFlowProps {
  onComplete: () => void
  onBack: () => void
}

type Step = 'email' | 'otp' | 'password' | 'success'

export function ForgotPasswordFlow({ onComplete, onBack }: ForgotPasswordFlowProps) {
  const [step, setStep] = useState<Step>('email')
  const [emailOrPhone, setEmailOrPhone] = useState('')
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [generatedOTP, setGeneratedOTP] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const passwordStrength = newPassword ? calculatePasswordStrength(newPassword) : null

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!emailOrPhone) {
      setErrors({ email: 'Email or phone is required' })
      return
    }
    
    if (!validateEmail(emailOrPhone) && !validatePhone(emailOrPhone)) {
      setErrors({ email: 'Please enter a valid email or phone number' })
      return
    }
    
    const otp = generateOTP()
    setGeneratedOTP(otp)
    console.log('OTP sent:', otp)
    setErrors({})
    setStep('otp')
  }

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleOTPSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const enteredOTP = otp.join('')
    
    if (enteredOTP.length !== 6) {
      setErrors({ otp: 'Please enter all 6 digits' })
      return
    }
    
    if (enteredOTP !== generatedOTP) {
      setErrors({ otp: 'Invalid OTP. Please try again.' })
      return
    }
    
    setErrors({})
    setStep('password')
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newErrors: Record<string, string> = {}
    
    if (!newPassword) {
      newErrors.password = 'Password is required'
    } else if (newPassword.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    setErrors({})
    setStep('success')
  }

  const handleComplete = () => {
    onComplete()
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
            <AnimatePresence mode="wait">
              {step === 'email' && (
                <motion.div
                  key="email-header"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <CardTitle className="text-2xl font-bold">Forgot Password?</CardTitle>
                  <CardDescription>
                    Enter your email or phone to receive a verification code
                  </CardDescription>
                </motion.div>
              )}
              {step === 'otp' && (
                <motion.div
                  key="otp-header"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <CardTitle className="text-2xl font-bold">Verify OTP</CardTitle>
                  <CardDescription>
                    Enter the 6-digit code sent to {emailOrPhone}
                  </CardDescription>
                </motion.div>
              )}
              {step === 'password' && (
                <motion.div
                  key="password-header"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <CardTitle className="text-2xl font-bold">Set New Password</CardTitle>
                  <CardDescription>
                    Create a strong password for your account
                  </CardDescription>
                </motion.div>
              )}
              {step === 'success' && (
                <motion.div
                  key="success-header"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <div className="flex justify-center mb-4">
                    <CheckCircle size={64} weight="fill" className="text-success" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Password Reset!</CardTitle>
                  <CardDescription>
                    Your password has been successfully reset
                  </CardDescription>
                </motion.div>
              )}
            </AnimatePresence>
          </CardHeader>
          <CardContent>
            <AnimatePresence mode="wait">
              {step === 'email' && (
                <motion.form
                  key="email-form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleEmailSubmit}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="email-or-phone">Email or Phone Number</Label>
                    <Input
                      id="email-or-phone"
                      type="text"
                      placeholder="your@email.com or 9876543210"
                      value={emailOrPhone}
                      onChange={(e) => {
                        setEmailOrPhone(e.target.value)
                        if (errors.email) {
                          setErrors({ ...errors, email: '' })
                        }
                      }}
                      className={cn(errors.email && 'border-destructive')}
                    />
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-destructive"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Send Verification Code
                  </Button>
                  
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={onBack}
                  >
                    Back to Sign In
                  </Button>
                </motion.form>
              )}

              {step === 'otp' && (
                <motion.form
                  key="otp-form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handleOTPSubmit}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label>Verification Code</Label>
                    <div className="flex gap-2 justify-center">
                      {otp.map((digit, index) => (
                        <Input
                          key={index}
                          id={`otp-${index}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOTPChange(index, e.target.value)}
                          className={cn(
                            'w-12 h-12 text-center text-lg font-semibold',
                            errors.otp && 'border-destructive'
                          )}
                        />
                      ))}
                    </div>
                    {errors.otp && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-destructive text-center"
                      >
                        {errors.otp}
                      </motion.p>
                    )}
                    <p className="text-xs text-center text-muted-foreground">
                      Demo OTP: {generatedOTP}
                    </p>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Verify Code
                  </Button>
                  
                  <button
                    type="button"
                    className="w-full text-sm text-primary hover:underline"
                    onClick={() => {
                      const newOtp = generateOTP()
                      setGeneratedOTP(newOtp)
                      console.log('New OTP:', newOtp)
                    }}
                  >
                    Resend Code
                  </button>
                </motion.form>
              )}

              {step === 'password' && (
                <motion.form
                  key="password-form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  onSubmit={handlePasswordSubmit}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <div className="relative">
                      <Input
                        id="new-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a strong password"
                        value={newPassword}
                        onChange={(e) => {
                          setNewPassword(e.target.value)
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

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Re-enter your password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value)
                          if (errors.confirmPassword) {
                            setErrors({ ...errors, confirmPassword: '' })
                          }
                        }}
                        className={cn(errors.confirmPassword && 'border-destructive')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showConfirmPassword ? <EyeSlash size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-destructive"
                      >
                        {errors.confirmPassword}
                      </motion.p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Reset Password
                  </Button>
                </motion.form>
              )}

              {step === 'success' && (
                <motion.div
                  key="success-content"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-4"
                >
                  <p className="text-center text-muted-foreground">
                    You can now sign in with your new password
                  </p>
                  <Button onClick={handleComplete} className="w-full" size="lg">
                    Continue to Sign In
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
