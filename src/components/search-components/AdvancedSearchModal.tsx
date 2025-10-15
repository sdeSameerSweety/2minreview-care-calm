import { useState } from 'react'
import { X, MagnifyingGlass } from '@phosphor-icons/react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { format } from 'date-fns'
import { CalendarBlank } from '@phosphor-icons/react'

interface AdvancedSearchModalProps {
  onClose: () => void
  onApply: (filters: AdvancedFilters) => void
}

interface AdvancedFilters {
  entityType: string
  location: {
    city: string
    state: string
  }
  ratingRange: [number, number]
  dateRange: {
    from: Date | undefined
    to: Date | undefined
  }
  reviewerType: string
  keywords: string
}

export default function AdvancedSearchModal({ onClose, onApply }: AdvancedSearchModalProps) {
  const [filters, setFilters] = useState<AdvancedFilters>({
    entityType: 'all',
    location: { city: '', state: '' },
    ratingRange: [1, 5],
    dateRange: { from: undefined, to: undefined },
    reviewerType: 'all',
    keywords: ''
  })

  const handleApply = () => {
    onApply(filters)
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MagnifyingGlass size={24} />
            Advanced Search
          </DialogTitle>
          <DialogDescription>
            Refine your search with detailed filters
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Entity Type</Label>
              <Select
                value={filters.entityType}
                onValueChange={(value) => setFilters({ ...filters, entityType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="college">College</SelectItem>
                  <SelectItem value="course">Course</SelectItem>
                  <SelectItem value="company">Company</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Reviewer Type</Label>
              <Select
                value={filters.reviewerType}
                onValueChange={(value) => setFilters({ ...filters, reviewerType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reviewers</SelectItem>
                  <SelectItem value="student">Current Student</SelectItem>
                  <SelectItem value="alumni">Alumni</SelectItem>
                  <SelectItem value="employee">Employee</SelectItem>
                  <SelectItem value="ex-employee">Ex-Employee</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>City</Label>
              <Input
                placeholder="Enter city"
                value={filters.location.city}
                onChange={(e) =>
                  setFilters({ ...filters, location: { ...filters.location, city: e.target.value } })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>State</Label>
              <Select
                value={filters.location.state}
                onValueChange={(value) =>
                  setFilters({ ...filters, location: { ...filters.location, state: value } })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All States</SelectItem>
                  <SelectItem value="maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="karnataka">Karnataka</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                  <SelectItem value="uttar-pradesh">Uttar Pradesh</SelectItem>
                  <SelectItem value="west-bengal">West Bengal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Rating Range: {filters.ratingRange[0]} - {filters.ratingRange[1]} stars</Label>
            <Slider
              min={1}
              max={5}
              step={0.5}
              value={filters.ratingRange}
              onValueChange={(value) => setFilters({ ...filters, ratingRange: value as [number, number] })}
              className="py-4"
            />
          </div>

          <div className="space-y-2">
            <Label>Date Range</Label>
            <div className="grid grid-cols-2 gap-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="justify-start text-left font-normal">
                    <CalendarBlank size={16} className="mr-2" />
                    {filters.dateRange.from ? format(filters.dateRange.from, 'PP') : 'From date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={filters.dateRange.from}
                    onSelect={(date) =>
                      setFilters({ ...filters, dateRange: { ...filters.dateRange, from: date } })
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="justify-start text-left font-normal">
                    <CalendarBlank size={16} className="mr-2" />
                    {filters.dateRange.to ? format(filters.dateRange.to, 'PP') : 'To date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={filters.dateRange.to}
                    onSelect={(date) =>
                      setFilters({ ...filters, dateRange: { ...filters.dateRange, to: date } })
                    }
                    initialFocus
                    disabled={(date) => filters.dateRange.from ? date < filters.dateRange.from : false}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Specific Keywords</Label>
            <Input
              placeholder="Enter keywords separated by commas"
              value={filters.keywords}
              onChange={(e) => setFilters({ ...filters, keywords: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">e.g. "placement, faculty, infrastructure"</p>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleApply}>
            Apply Filters
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
