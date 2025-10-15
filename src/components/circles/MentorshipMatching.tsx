import { useState } from 'react'
import { MagnifyingGlass, Star, CalendarCheck, Briefcase, Clock } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { generateMockMentors, MentorProfile } from '@/lib/circles'
import { MentorshipRequestModal } from './MentorshipRequestModal'
import { MentorshipDashboard } from './MentorshipDashboard'

export function MentorshipMatching() {
  const [mentors] = useState<MentorProfile[]>(generateMockMentors())
  const [searchQuery, setSearchQuery] = useState('')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [experienceFilter, setExperienceFilter] = useState('all')
  const [availabilityFilter, setAvailabilityFilter] = useState('all')
  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(null)
  const [view, setView] = useState<'browse' | 'dashboard'>('browse')

  const filteredMentors = mentors.filter(mentor => {
    if (searchQuery && !mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !mentor.expertise.some(e => e.toLowerCase().includes(searchQuery.toLowerCase()))) {
      return false
    }
    if (industryFilter !== 'all' && mentor.industry !== industryFilter) return false
    if (experienceFilter !== 'all' && mentor.experienceLevel !== experienceFilter) return false
    if (availabilityFilter !== 'all' && mentor.availability !== availabilityFilter) return false
    return true
  })

  if (view === 'dashboard') {
    return <MentorshipDashboard onBack={() => setView('browse')} />
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">Find a Mentor</h1>
              <p className="text-muted-foreground text-lg">
                Connect with experienced professionals who can guide your career journey
              </p>
            </div>
            <Button onClick={() => setView('dashboard')} variant="outline" size="lg">
              My Mentorships
            </Button>
          </div>

          <div className="relative mb-6">
            <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Search mentors by name, expertise, or industry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <Select value={industryFilter} onValueChange={setIndustryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Industries</SelectItem>
                <SelectItem value="Technology">Technology</SelectItem>
                <SelectItem value="Startups">Startups</SelectItem>
                <SelectItem value="Finance">Finance</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
              </SelectContent>
            </Select>

            <Select value={experienceFilter} onValueChange={setExperienceFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Experience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Experience</SelectItem>
                <SelectItem value="5+ years">5+ years</SelectItem>
                <SelectItem value="8+ years">8+ years</SelectItem>
                <SelectItem value="10+ years">10+ years</SelectItem>
                <SelectItem value="12+ years">12+ years</SelectItem>
              </SelectContent>
            </Select>

            <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Availability</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="limited">Limited</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-4">
          <h2 className="text-2xl font-bold">
            Available Mentors
            <span className="text-muted-foreground ml-2">({filteredMentors.length})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map(mentor => (
            <MentorCard
              key={mentor.id}
              mentor={mentor}
              onRequestMentorship={() => setSelectedMentor(mentor)}
            />
          ))}
        </div>

        {filteredMentors.length === 0 && (
          <div className="text-center py-16">
            <Star size={64} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No mentors found</h3>
            <p className="text-muted-foreground">Try adjusting your filters</p>
          </div>
        )}
      </div>

      {selectedMentor && (
        <MentorshipRequestModal
          mentor={selectedMentor}
          onClose={() => setSelectedMentor(null)}
        />
      )}
    </div>
  )
}

interface MentorCardProps {
  mentor: MentorProfile
  onRequestMentorship: () => void
}

function MentorCard({ mentor, onRequestMentorship }: MentorCardProps) {
  const availabilityColors = {
    available: 'bg-green-500',
    limited: 'bg-yellow-500',
    unavailable: 'bg-red-500',
  }

  const availabilityText = {
    available: 'Available',
    limited: 'Limited Availability',
    unavailable: 'Unavailable',
  }

  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={mentor.avatar} />
            <AvatarFallback>{mentor.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{mentor.name}</h3>
            <p className="text-sm text-muted-foreground">{mentor.role}</p>
            <p className="text-sm text-muted-foreground">{mentor.company}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star weight="fill" className="text-amber-500" size={18} />
            <span className="font-semibold">{mentor.rating}</span>
            <span className="text-muted-foreground text-sm">/5</span>
          </div>
          <div className="text-sm text-muted-foreground">
            {mentor.menteesHelped} mentees helped
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Briefcase size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium">{mentor.experienceLevel}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {mentor.expertise.slice(0, 3).map(skill => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {mentor.expertise.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{mentor.expertise.length - 3}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${availabilityColors[mentor.availability]}`} />
          <span className="text-sm">{availabilityText[mentor.availability]}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={onRequestMentorship}
          className="w-full"
          disabled={mentor.availability === 'unavailable'}
        >
          Request Mentorship
        </Button>
      </CardFooter>
    </Card>
  )
}
