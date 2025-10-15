import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, ArrowLeft, ArrowRight, Upload, Rocket } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

interface ApplicationFlowProps {
  onComplete: () => void
  onBack: () => void
}

type Step = 'eligibility' | 'application' | 'confirmation'

interface FormData {
  age: string
  status: string
  businessStage: string
  whyJoin: string
  name: string
  email: string
  phone: string
  location: string
  education: string
  problem: string
  targetCustomers: string
  revenueModel: string
  referral: string
}

export function ApplicationFlow({ onComplete, onBack }: ApplicationFlowProps) {
  const [step, setStep] = useState<Step>('eligibility')
  const [isEligible, setIsEligible] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    age: '',
    status: '',
    businessStage: '',
    whyJoin: '',
    name: '',
    email: '',
    phone: '',
    location: '',
    education: '',
    problem: '',
    targetCustomers: '',
    revenueModel: '',
    referral: ''
  })

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const checkEligibility = () => {
    const age = parseInt(formData.age)
    if (age >= 18 && formData.status && formData.businessStage && formData.whyJoin.length >= 50) {
      setIsEligible(true)
    }
  }

  const handleSubmit = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    })
    setStep('confirmation')
  }

  const progressPercentage = 
    step === 'eligibility' ? 33 :
    step === 'application' ? 66 :
    100

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Training
          </Button>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Program Application</h1>
              <Badge variant="secondary">{progressPercentage}% Complete</Badge>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 'eligibility' && (
            <motion.div
              key="eligibility"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Eligibility Check</CardTitle>
                  <CardDescription>
                    Let's make sure you meet the basic requirements for this program
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter your age"
                      value={formData.age}
                      onChange={(e) => updateFormData('age', e.target.value)}
                      onBlur={checkEligibility}
                    />
                    {formData.age && parseInt(formData.age) >= 18 && (
                      <p className="text-sm text-success flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" />
                        You meet the age requirement
                      </p>
                    )}
                    {formData.age && parseInt(formData.age) < 18 && (
                      <p className="text-sm text-destructive">
                        You must be at least 18 years old
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Current Status</Label>
                    <RadioGroup value={formData.status} onValueChange={(val) => {
                      updateFormData('status', val)
                      setTimeout(checkEligibility, 100)
                    }}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="student" id="student" />
                        <Label htmlFor="student" className="font-normal">Student</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="employed" id="employed" />
                        <Label htmlFor="employed" className="font-normal">Employed</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="unemployed" id="unemployed" />
                        <Label htmlFor="unemployed" className="font-normal">Unemployed</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="entrepreneur" id="entrepreneur" />
                        <Label htmlFor="entrepreneur" className="font-normal">Entrepreneur</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessStage">Business Stage</Label>
                    <Select value={formData.businessStage} onValueChange={(val) => {
                      updateFormData('businessStage', val)
                      setTimeout(checkEligibility, 100)
                    }}>
                      <SelectTrigger id="businessStage">
                        <SelectValue placeholder="Select your stage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="idea">Just have an idea</SelectItem>
                        <SelectItem value="started">Started working on it</SelectItem>
                        <SelectItem value="running">Running a business</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="whyJoin">Why do you want to join this program?</Label>
                    <Textarea
                      id="whyJoin"
                      placeholder="Share your motivation and what you hope to achieve... (minimum 50 words)"
                      value={formData.whyJoin}
                      onChange={(e) => updateFormData('whyJoin', e.target.value)}
                      onBlur={checkEligibility}
                      rows={5}
                      className="resize-none"
                    />
                    <p className="text-sm text-muted-foreground">
                      {formData.whyJoin.split(' ').filter(w => w).length} / ~50 words
                    </p>
                  </div>

                  {isEligible && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-success/10 border border-success/20 rounded-lg"
                    >
                      <div className="flex items-center gap-2 text-success font-semibold">
                        <CheckCircle className="h-5 w-5" />
                        You're eligible! ✓
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Great! You meet all the requirements. Let's proceed with your application.
                      </p>
                    </motion.div>
                  )}

                  <Button
                    onClick={() => setStep('application')}
                    disabled={!isEligible}
                    className="w-full"
                    size="lg"
                  >
                    Continue to Application
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'application' && (
            <motion.div
              key="application"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Application Form</CardTitle>
                  <CardDescription>
                    Tell us more about yourself and your business idea
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => updateFormData('name', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => updateFormData('email', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={(e) => updateFormData('phone', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location (City) *</Label>
                      <Input
                        id="location"
                        placeholder="e.g., Bangalore"
                        value={formData.location}
                        onChange={(e) => updateFormData('location', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="education">Education Background</Label>
                    <Input
                      id="education"
                      placeholder="e.g., B.Tech Computer Science"
                      value={formData.education}
                      onChange={(e) => updateFormData('education', e.target.value)}
                    />
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h3 className="font-semibold">About Your Business Idea</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="problem">What problem are you solving? *</Label>
                      <Textarea
                        id="problem"
                        placeholder="Describe the problem your business will address..."
                        value={formData.problem}
                        onChange={(e) => updateFormData('problem', e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="targetCustomers">Who are your target customers? *</Label>
                      <Textarea
                        id="targetCustomers"
                        placeholder="Describe your ideal customers..."
                        value={formData.targetCustomers}
                        onChange={(e) => updateFormData('targetCustomers', e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="revenueModel">Revenue Model (if known)</Label>
                      <Input
                        id="revenueModel"
                        placeholder="e.g., Subscription, Commission, Product Sales"
                        value={formData.revenueModel}
                        onChange={(e) => updateFormData('revenueModel', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="referral">How did you hear about us?</Label>
                    <Select value={formData.referral} onValueChange={(val) => updateFormData('referral', val)}>
                      <SelectTrigger id="referral">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="social">Social Media</SelectItem>
                        <SelectItem value="friend">Friend/Colleague</SelectItem>
                        <SelectItem value="search">Google Search</SelectItem>
                        <SelectItem value="college">College/University</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Upload Resume/Portfolio (Optional)</Label>
                    <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PDF, DOC up to 5MB
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setStep('eligibility')}
                      className="flex-1"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={!formData.name || !formData.email || !formData.phone || !formData.location || !formData.problem || !formData.targetCustomers}
                      className="flex-1"
                      size="lg"
                    >
                      Submit Application
                      <Rocket className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step === 'confirmation' && (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="text-center">
                <CardContent className="py-12">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                  >
                    <CheckCircle className="h-24 w-24 mx-auto mb-6 text-success" weight="fill" />
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold mb-4">Application Received!</h2>
                  
                  <p className="text-lg text-muted-foreground mb-6 max-w-md mx-auto">
                    Thank you for applying to our entrepreneurship training program. 
                    We'll review your application and contact you within 7 days.
                  </p>

                  <div className="bg-muted/50 rounded-lg p-6 mb-8 max-w-md mx-auto">
                    <p className="text-sm text-muted-foreground mb-2">
                      A confirmation email has been sent to:
                    </p>
                    <p className="font-semibold">{formData.email}</p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold">What's Next?</h3>
                    <div className="grid gap-3 text-left max-w-md mx-auto">
                      <div className="flex gap-3 items-start">
                        <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">1</span>
                        </div>
                        <div>
                          <p className="font-medium">Review Process</p>
                          <p className="text-sm text-muted-foreground">Our team will review your application</p>
                        </div>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">2</span>
                        </div>
                        <div>
                          <p className="font-medium">Interview (if selected)</p>
                          <p className="text-sm text-muted-foreground">Quick 15-minute video call</p>
                        </div>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-xs font-bold text-primary">3</span>
                        </div>
                        <div>
                          <p className="font-medium">Confirmation</p>
                          <p className="text-sm text-muted-foreground">Get your batch details and onboarding info</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t">
                    <p className="text-sm text-muted-foreground mb-4">
                      Explore resources while you wait
                    </p>
                    <div className="flex gap-3 justify-center flex-wrap">
                      <Button variant="outline" onClick={onComplete}>
                        Back to Dashboard
                      </Button>
                      <Button variant="outline">
                        Browse Resources
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
