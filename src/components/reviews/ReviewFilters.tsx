import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ReviewFilters as Filters, EntityType, ReviewLanguage } from '@/lib/reviews'
import { X } from '@phosphor-icons/react'

interface ReviewFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
  onReset: () => void
}

export function ReviewFilters({ filters, onFiltersChange, onReset }: ReviewFiltersProps) {
  const toggleEntityType = (type: EntityType) => {
    const newTypes = filters.entityTypes.includes(type)
      ? filters.entityTypes.filter(t => t !== type)
      : [...filters.entityTypes, type]
    onFiltersChange({ ...filters, entityTypes: newTypes })
  }

  const toggleLanguage = (lang: ReviewLanguage) => {
    const newLangs = filters.language.includes(lang)
      ? filters.language.filter(l => l !== lang)
      : [...filters.language, lang]
    onFiltersChange({ ...filters, language: newLangs })
  }

  return (
    <Card className="sticky top-20">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Filters</CardTitle>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="h-8 px-2 text-muted-foreground hover:text-foreground"
        >
          <X size={16} className="mr-1" />
          Reset
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Entity Type</h4>
          <div className="space-y-2">
            {(['college', 'course', 'company', 'tool'] as EntityType[]).map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type}`}
                  checked={filters.entityTypes.includes(type)}
                  onCheckedChange={() => toggleEntityType(type)}
                />
                <Label
                  htmlFor={`type-${type}`}
                  className="text-sm font-normal capitalize cursor-pointer"
                >
                  {type}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium">Minimum Rating</h4>
          <Select
            value={filters.minRating.toString()}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, minRating: parseInt(value) })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0">All Ratings</SelectItem>
              <SelectItem value="5">5 ⭐ Only</SelectItem>
              <SelectItem value="4">4 ⭐ & Above</SelectItem>
              <SelectItem value="3">3 ⭐ & Above</SelectItem>
              <SelectItem value="2">2 ⭐ & Above</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="verified-only" className="text-sm font-medium">
              Verified Only
            </Label>
            <Switch
              id="verified-only"
              checked={filters.verifiedOnly}
              onCheckedChange={(checked) =>
                onFiltersChange({ ...filters, verifiedOnly: checked })
              }
            />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium">Language</h4>
          <div className="space-y-2">
            {(['en', 'hi', 'regional'] as ReviewLanguage[]).map((lang) => (
              <div key={lang} className="flex items-center space-x-2">
                <Checkbox
                  id={`lang-${lang}`}
                  checked={filters.language.includes(lang)}
                  onCheckedChange={() => toggleLanguage(lang)}
                />
                <Label
                  htmlFor={`lang-${lang}`}
                  className="text-sm font-normal capitalize cursor-pointer"
                >
                  {lang === 'en' ? 'English' : lang === 'hi' ? 'Hindi' : 'Regional'}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-medium">Sort By</h4>
          <Select
            value={filters.sortBy}
            onValueChange={(value: any) =>
              onFiltersChange({ ...filters, sortBy: value })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="helpful">Most Helpful</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
