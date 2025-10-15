import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { X } from '@phosphor-icons/react'
import { StudentProfile, ProfessionalProfile, EntrepreneurProfile } from '@/lib/auth'
import { cn } from '@/lib/utils'

interface ProfileSetupProps {
  userType: 'student' | 'professional' | 'entrepreneur'
  onComplete: (profile: StudentProfile | ProfessionalProfile | EntrepreneurProfile) => void
  onSkip: () => void
}

export function ProfileSetup({ userType, onComplete, onSkip }: ProfileSetupProps) {
  if (userType === 'student') {
    return <StudentProfileForm onComplete={onComplete} onSkip={onSkip} />
  } else if (userType === 'professional') {
    return <ProfessionalProfileForm onComplete={onComplete} onSkip={onSkip} />
  } else {
    return <EntrepreneurProfileForm onComplete={onComplete} onSkip={onSkip} />
  }
}

function StudentProfileForm({ onComplete, onSkip }: { onComplete: (profile: StudentProfile) => void; onSkip: () => void }) {
  const [name, setName] = useState('')
  const [educationLevel, setEducationLevel] = useState('')
  const [targetCollege, setTargetCollege] = useState('')
  const [examRank, setExamRank] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [language, setLanguage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newErrors: Record<string, string> = {}
    
    if (!name) newErrors.name = 'Name is required'
    if (!educationLevel) newErrors.educationLevel = 'Education level is required'
    if (!city) newErrors.city = 'City is required'
    if (!state) newErrors.state = 'State is required'
    if (!language) newErrors.language = 'Language is required'
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    onComplete({
      educationLevel,
      targetCollege,
      examRank,
      city,
      state,
      language,
    })
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Student Profile Setup</h2>
        <p className="text-muted-foreground">
          Tell us about your education and goals
        </p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (errors.name) setErrors({ ...errors, name: '' })
              }}
              className={cn(errors.name && 'border-destructive')}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="education">Current Education Level *</Label>
            <Select
              value={educationLevel}
              onValueChange={(value) => {
                setEducationLevel(value)
                if (errors.educationLevel) setErrors({ ...errors, educationLevel: '' })
              }}
            >
              <SelectTrigger className={cn(errors.educationLevel && 'border-destructive')}>
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10th">10th Grade</SelectItem>
                <SelectItem value="12th">12th Grade</SelectItem>
                <SelectItem value="undergraduate">Undergraduate</SelectItem>
                <SelectItem value="postgraduate">Postgraduate</SelectItem>
              </SelectContent>
            </Select>
            {errors.educationLevel && (
              <p className="text-sm text-destructive">{errors.educationLevel}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="target">Target College/Exam (Optional)</Label>
          <Input
            id="target"
            placeholder="e.g., IIT Bombay, NEET, UPSC"
            value={targetCollege}
            onChange={(e) => setTargetCollege(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="rank">JEE/NEET Rank (If applicable)</Label>
          <Input
            id="rank"
            placeholder="e.g., AIR 1234"
            value={examRank}
            onChange={(e) => setExamRank(e.target.value)}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              placeholder="Your city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value)
                if (errors.city) setErrors({ ...errors, city: '' })
              }}
              className={cn(errors.city && 'border-destructive')}
            />
            {errors.city && (
              <p className="text-sm text-destructive">{errors.city}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="state">State *</Label>
            <Input
              id="state"
              placeholder="Your state"
              value={state}
              onChange={(e) => {
                setState(e.target.value)
                if (errors.state) setErrors({ ...errors, state: '' })
              }}
              className={cn(errors.state && 'border-destructive')}
            />
            {errors.state && (
              <p className="text-sm text-destructive">{errors.state}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="language">Preferred Language *</Label>
          <Select
            value={language}
            onValueChange={(value) => {
              setLanguage(value)
              if (errors.language) setErrors({ ...errors, language: '' })
            }}
          >
            <SelectTrigger className={cn(errors.language && 'border-destructive')}>
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
              <SelectItem value="both">Both</SelectItem>
            </SelectContent>
          </Select>
          {errors.language && (
            <p className="text-sm text-destructive">{errors.language}</p>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onSkip} className="flex-1">
            Skip
          </Button>
          <Button type="submit" className="flex-1">
            Continue
          </Button>
        </div>
      </motion.form>
    </div>
  )
}

function ProfessionalProfileForm({ onComplete, onSkip }: { onComplete: (profile: ProfessionalProfile) => void; onSkip: () => void }) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [company, setCompany] = useState('')
  const [experience, setExperience] = useState('')
  const [skills, setSkills] = useState<string[]>([])
  const [skillInput, setSkillInput] = useState('')
  const [careerGoals, setCareerGoals] = useState('')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()])
      setSkillInput('')
    }
  }

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newErrors: Record<string, string> = {}
    
    if (!name) newErrors.name = 'Name is required'
    if (!role) newErrors.role = 'Role is required'
    if (!company) newErrors.company = 'Company is required'
    if (!experience) newErrors.experience = 'Experience is required'
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    onComplete({
      role,
      company,
      yearsOfExperience: parseInt(experience),
      skills,
      careerGoals,
      linkedinUrl,
    })
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Professional Profile Setup</h2>
        <p className="text-muted-foreground">
          Tell us about your career and aspirations
        </p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (errors.name) setErrors({ ...errors, name: '' })
            }}
            className={cn(errors.name && 'border-destructive')}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name}</p>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="role">Current Role *</Label>
            <Input
              id="role"
              placeholder="e.g., Software Engineer"
              value={role}
              onChange={(e) => {
                setRole(e.target.value)
                if (errors.role) setErrors({ ...errors, role: '' })
              }}
              className={cn(errors.role && 'border-destructive')}
            />
            {errors.role && (
              <p className="text-sm text-destructive">{errors.role}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Company *</Label>
            <Input
              id="company"
              placeholder="e.g., Google"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value)
                if (errors.company) setErrors({ ...errors, company: '' })
              }}
              className={cn(errors.company && 'border-destructive')}
            />
            {errors.company && (
              <p className="text-sm text-destructive">{errors.company}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="experience">Years of Experience *</Label>
          <Select
            value={experience}
            onValueChange={(value) => {
              setExperience(value)
              if (errors.experience) setErrors({ ...errors, experience: '' })
            }}
          >
            <SelectTrigger className={cn(errors.experience && 'border-destructive')}>
              <SelectValue placeholder="Select years" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">Less than 1 year</SelectItem>
              <SelectItem value="1">1-2 years</SelectItem>
              <SelectItem value="3">3-5 years</SelectItem>
              <SelectItem value="6">6-10 years</SelectItem>
              <SelectItem value="11">10+ years</SelectItem>
            </SelectContent>
          </Select>
          {errors.experience && (
            <p className="text-sm text-destructive">{errors.experience}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="skills">Skills (Optional)</Label>
          <div className="flex gap-2">
            <Input
              id="skills"
              placeholder="Add a skill"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addSkill()
                }
              }}
            />
            <Button type="button" onClick={addSkill} variant="outline">
              Add
            </Button>
          </div>
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)}>
                    <X size={14} />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="goals">Career Goals (Optional)</Label>
          <Textarea
            id="goals"
            placeholder="What are your career aspirations?"
            value={careerGoals}
            onChange={(e) => setCareerGoals(e.target.value)}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="linkedin">LinkedIn Profile (Optional)</Label>
          <Input
            id="linkedin"
            type="url"
            placeholder="https://linkedin.com/in/username"
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onSkip} className="flex-1">
            Skip
          </Button>
          <Button type="submit" className="flex-1">
            Continue
          </Button>
        </div>
      </motion.form>
    </div>
  )
}

function EntrepreneurProfileForm({ onComplete, onSkip }: { onComplete: (profile: EntrepreneurProfile) => void; onSkip: () => void }) {
  const [name, setName] = useState('')
  const [businessStage, setBusinessStage] = useState<'idea' | 'started' | 'running' | ''>('')
  const [industry, setIndustry] = useState('')
  const [teamSize, setTeamSize] = useState('')
  const [fundingStatus, setFundingStatus] = useState('')
  const [goals, setGoals] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const newErrors: Record<string, string> = {}
    
    if (!name) newErrors.name = 'Name is required'
    if (!businessStage) newErrors.businessStage = 'Business stage is required'
    if (!industry) newErrors.industry = 'Industry is required'
    if (!teamSize) newErrors.teamSize = 'Team size is required'
    if (!fundingStatus) newErrors.fundingStatus = 'Funding status is required'
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    onComplete({
      businessStage: businessStage as 'idea' | 'started' | 'running',
      industry,
      teamSize,
      fundingStatus,
      goals,
    })
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Entrepreneur Profile Setup</h2>
        <p className="text-muted-foreground">
          Tell us about your business journey
        </p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (errors.name) setErrors({ ...errors, name: '' })
            }}
            className={cn(errors.name && 'border-destructive')}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="stage">Business Stage *</Label>
          <Select
            value={businessStage}
            onValueChange={(value) => {
              setBusinessStage(value as 'idea' | 'started' | 'running')
              if (errors.businessStage) setErrors({ ...errors, businessStage: '' })
            }}
          >
            <SelectTrigger className={cn(errors.businessStage && 'border-destructive')}>
              <SelectValue placeholder="Select stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="idea">Idea Stage</SelectItem>
              <SelectItem value="started">Just Started</SelectItem>
              <SelectItem value="running">Running Business</SelectItem>
            </SelectContent>
          </Select>
          {errors.businessStage && (
            <p className="text-sm text-destructive">{errors.businessStage}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry">Industry/Domain *</Label>
          <Input
            id="industry"
            placeholder="e.g., EdTech, FinTech, E-commerce"
            value={industry}
            onChange={(e) => {
              setIndustry(e.target.value)
              if (errors.industry) setErrors({ ...errors, industry: '' })
            }}
            className={cn(errors.industry && 'border-destructive')}
          />
          {errors.industry && (
            <p className="text-sm text-destructive">{errors.industry}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="team">Team Size *</Label>
          <Select
            value={teamSize}
            onValueChange={(value) => {
              setTeamSize(value)
              if (errors.teamSize) setErrors({ ...errors, teamSize: '' })
            }}
          >
            <SelectTrigger className={cn(errors.teamSize && 'border-destructive')}>
              <SelectValue placeholder="Select team size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="solo">Solo Founder</SelectItem>
              <SelectItem value="2-5">2-5 people</SelectItem>
              <SelectItem value="6-10">6-10 people</SelectItem>
              <SelectItem value="11+">11+ people</SelectItem>
            </SelectContent>
          </Select>
          {errors.teamSize && (
            <p className="text-sm text-destructive">{errors.teamSize}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="funding">Funding Status *</Label>
          <Select
            value={fundingStatus}
            onValueChange={(value) => {
              setFundingStatus(value)
              if (errors.fundingStatus) setErrors({ ...errors, fundingStatus: '' })
            }}
          >
            <SelectTrigger className={cn(errors.fundingStatus && 'border-destructive')}>
              <SelectValue placeholder="Select funding status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bootstrapped">Bootstrapped</SelectItem>
              <SelectItem value="seed">Seed Funded</SelectItem>
              <SelectItem value="series-a">Series A</SelectItem>
              <SelectItem value="series-b+">Series B+</SelectItem>
              <SelectItem value="seeking">Seeking Funding</SelectItem>
            </SelectContent>
          </Select>
          {errors.fundingStatus && (
            <p className="text-sm text-destructive">{errors.fundingStatus}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="goals">Business Goals (Optional)</Label>
          <Textarea
            id="goals"
            placeholder="What are you looking to achieve?"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            rows={3}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onSkip} className="flex-1">
            Skip
          </Button>
          <Button type="submit" className="flex-1">
            Continue
          </Button>
        </div>
      </motion.form>
    </div>
  )
}
