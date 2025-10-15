import { useState } from 'react'
import { ArrowLeft, FunnelSimple, SlidersHorizontal, Star, MapPin, CheckCircle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { getColleges, type CollegeEntity } from '@/lib/search'

interface BrowseCollegesProps {
  onBack: () => void
  onCollegeClick: (id: string) => void
  onCompare: (ids: string[]) => void
}

export default function BrowseColleges({ onBack, onCollegeClick, onCompare }: BrowseCollegesProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [courseFilter, setCourseFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [feeRange, setFeeRange] = useState([0, 3000000])
  const [sortBy, setSortBy] = useState('rating')
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([])

  const colleges = getColleges()

  const filteredColleges = colleges.filter(college => {
    if (searchQuery && !college.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (courseFilter !== 'all' && !college.courses.some(c => c.toLowerCase() === courseFilter.toLowerCase())) {
      return false
    }
    if (typeFilter !== 'all' && college.type !== typeFilter) {
      return false
    }
    if (college.averageFee < feeRange[0] || college.averageFee > feeRange[1]) {
      return false
    }
    return true
  })

  const sortedColleges = [...filteredColleges].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'fee-low') return a.averageFee - b.averageFee
    if (sortBy === 'fee-high') return b.averageFee - a.averageFee
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    return 0
  })

  const toggleCompare = (id: string) => {
    if (selectedForCompare.includes(id)) {
      setSelectedForCompare(selectedForCompare.filter(cid => cid !== id))
    } else if (selectedForCompare.length < 3) {
      setSelectedForCompare([...selectedForCompare, id])
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Button variant="ghost" size="sm" onClick={onBack} className="mb-4">
            <ArrowLeft size={20} className="mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold mb-3">Find Your Perfect College</h1>
          <p className="text-lg text-muted-foreground">
            Compare {colleges.length}+ colleges across India based on ratings, fees, and placements
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Card className="p-6 sticky top-8">
              <div className="flex items-center gap-2 mb-6">
                <FunnelSimple size={20} />
                <h3 className="font-semibold text-lg">Filters</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <Label className="mb-3 block">Search</Label>
                  <Input
                    placeholder="Search colleges..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div>
                  <Label className="mb-3 block">Course</Label>
                  <Select value={courseFilter} onValueChange={setCourseFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Courses</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="management">Management</SelectItem>
                      <SelectItem value="science">Science</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="pharmacy">Pharmacy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-3 block">Type</Label>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="government">Government</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-3 block">
                    Fee Range: ₹{(feeRange[0] / 100000).toFixed(1)}L - ₹{(feeRange[1] / 100000).toFixed(1)}L
                  </Label>
                  <Slider
                    min={0}
                    max={3000000}
                    step={50000}
                    value={feeRange}
                    onValueChange={setFeeRange}
                    className="py-4"
                  />
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSearchQuery('')
                    setCourseFilter('all')
                    setTypeFilter('all')
                    setFeeRange([0, 3000000])
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            </Card>
          </aside>

          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {sortedColleges.length} colleges
              </p>
              <div className="flex items-center gap-3">
                <Label className="text-sm">Sort by:</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="fee-low">Fee (Low to High)</SelectItem>
                    <SelectItem value="fee-high">Fee (High to Low)</SelectItem>
                    <SelectItem value="name">Name (A-Z)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedForCompare.length > 0 && (
              <Card className="p-4 mb-6 bg-primary/5 border-primary/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{selectedForCompare.length} college(s) selected for comparison</p>
                    <p className="text-sm text-muted-foreground">Select up to 3 colleges to compare</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedForCompare([])}
                    >
                      Clear
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => onCompare(selectedForCompare)}
                      disabled={selectedForCompare.length < 2}
                    >
                      Compare Now
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            <div className="space-y-6">
              {sortedColleges.map((college) => (
                <Card key={college.id} className="p-6 hover:shadow-lg transition-all">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center text-4xl">
                        {college.logo}
                      </div>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3
                            className="text-xl font-semibold mb-2 cursor-pointer hover:text-primary"
                            onClick={() => onCollegeClick(college.id)}
                          >
                            {college.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <MapPin size={14} />
                            {college.location}
                            <span>•</span>
                            <Badge variant="outline" className="capitalize">
                              {college.type}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 bg-primary/10 px-3 py-2 rounded-lg">
                          <Star size={20} weight="fill" className="text-primary" />
                          <span className="text-xl font-bold text-primary">{college.rating}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Average Fee</p>
                          <p className="font-semibold">₹{(college.averageFee / 100000).toFixed(2)}L</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Placement Rate</p>
                          <p className="font-semibold">{college.placementRate}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Reviews</p>
                          <p className="font-semibold">{college.reviewCount.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Established</p>
                          <p className="font-semibold">{college.established}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Button onClick={() => onCollegeClick(college.id)}>
                          View Reviews
                        </Button>
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id={`compare-${college.id}`}
                            checked={selectedForCompare.includes(college.id)}
                            onCheckedChange={() => toggleCompare(college.id)}
                            disabled={selectedForCompare.length >= 3 && !selectedForCompare.includes(college.id)}
                          />
                          <Label
                            htmlFor={`compare-${college.id}`}
                            className="text-sm cursor-pointer"
                          >
                            Compare
                          </Label>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
