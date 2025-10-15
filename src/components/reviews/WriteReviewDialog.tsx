import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { StarRating } from './StarRating'
import { Entity, ReviewFormData, getDimensionsForEntityType, generateMockEntities } from '@/lib/reviews'
import { X, Upload, Plus, Check, Info } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface WriteReviewDialogProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: ReviewFormData) => void
}

type Step = 'entity' | 'rating' | 'experience' | 'media' | 'verification' | 'review'

export function WriteReviewDialog({ open, onClose, onSubmit }: WriteReviewDialogProps) {
  const [step, setStep] = useState<Step>('entity')
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null)
  const [formData, setFormData] = useState<Partial<ReviewFormData>>({
    rating: 0,
    dimensionRatings: [],
    pros: [],
    cons: [],
    media: [],
  })

  const entities = generateMockEntities()

  const steps: Step[] = ['entity', 'rating', 'experience', 'media', 'verification', 'review']
  const currentStepIndex = steps.indexOf(step)
  const progress = ((currentStepIndex + 1) / steps.length) * 100

  const resetForm = () => {
    setStep('entity')
    setSelectedEntity(null)
    setFormData({
      rating: 0,
      dimensionRatings: [],
      pros: [],
      cons: [],
      media: [],
    })
  }

  const handleEntitySelect = (entityId: string) => {
    const entity = entities.find(e => e.id === entityId)
    if (entity) {
      setSelectedEntity(entity)
      const dimensions = getDimensionsForEntityType(entity.type)
      setFormData({
        ...formData,
        entityId,
        dimensionRatings: dimensions.map(d => ({ dimension: d, rating: 0 })),
      })
    }
  }

  const handleSubmit = () => {
    if (!formData.entityId || !formData.rating || !formData.title || !formData.content) {
      toast.error('Please fill in all required fields')
      return
    }

    onSubmit(formData as ReviewFormData)
    toast.success('Review submitted successfully!', {
      description: 'Your review is being verified and will be published soon.',
    })
    resetForm()
    onClose()
  }

  const canProceed = () => {
    switch (step) {
      case 'entity':
        return !!selectedEntity
      case 'rating':
        return formData.rating! > 0
      case 'experience':
        return !!formData.title && !!formData.content
      default:
        return true
    }
  }

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Write Your Review</DialogTitle>
        </DialogHeader>

        <div className="mb-6">
          <Progress value={progress} className="h-2" />
          <p className="text-sm text-muted-foreground mt-2">
            Step {currentStepIndex + 1} of {steps.length}
          </p>
        </div>

        {step === 'entity' && (
          <EntitySelectionStep
            entities={entities}
            selectedEntityId={selectedEntity?.id}
            onSelect={handleEntitySelect}
          />
        )}

        {step === 'rating' && selectedEntity && (
          <RatingStep
            entity={selectedEntity}
            rating={formData.rating || 0}
            dimensionRatings={formData.dimensionRatings || []}
            onRatingChange={(rating) => setFormData({ ...formData, rating })}
            onDimensionRatingChange={(dimension, rating) => {
              const updated = formData.dimensionRatings?.map(dr =>
                dr.dimension === dimension ? { ...dr, rating } : dr
              )
              setFormData({ ...formData, dimensionRatings: updated })
            }}
          />
        )}

        {step === 'experience' && (
          <ExperienceStep
            title={formData.title || ''}
            content={formData.content || ''}
            pros={formData.pros || []}
            cons={formData.cons || []}
            dateRange={formData.dateRange}
            onTitleChange={(title) => setFormData({ ...formData, title })}
            onContentChange={(content) => setFormData({ ...formData, content })}
            onProsChange={(pros) => setFormData({ ...formData, pros })}
            onConsChange={(cons) => setFormData({ ...formData, cons })}
            onDateRangeChange={(dateRange) => setFormData({ ...formData, dateRange })}
          />
        )}

        {step === 'media' && (
          <MediaStep
            media={formData.media || []}
            onMediaChange={(media) => setFormData({ ...formData, media })}
          />
        )}

        {step === 'verification' && (
          <VerificationStep
            verificationDocs={formData.verificationDocs}
            onDocsChange={(docs) => setFormData({ ...formData, verificationDocs: docs })}
          />
        )}

        {step === 'review' && selectedEntity && (
          <ReviewStep formData={formData as ReviewFormData} entity={selectedEntity} />
        )}

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => {
              const prevIndex = Math.max(0, currentStepIndex - 1)
              setStep(steps[prevIndex])
            }}
            disabled={currentStepIndex === 0}
          >
            Back
          </Button>

          {currentStepIndex === steps.length - 1 ? (
            <Button onClick={handleSubmit} disabled={!canProceed()} size="lg">
              Submit Review
            </Button>
          ) : (
            <Button
              onClick={() => {
                const nextIndex = Math.min(steps.length - 1, currentStepIndex + 1)
                setStep(steps[nextIndex])
              }}
              disabled={!canProceed()}
            >
              Next
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function EntitySelectionStep({
  entities,
  selectedEntityId,
  onSelect,
}: {
  entities: Entity[]
  selectedEntityId?: string
  onSelect: (id: string) => void
}) {
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = entities.filter(e =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-4">
      <div>
        <Label>Search Entity</Label>
        <Input
          placeholder="Search for colleges, courses, companies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto">
        {filtered.map((entity) => (
          <button
            key={entity.id}
            onClick={() => onSelect(entity.id)}
            className={`p-4 border rounded-lg text-left transition-all hover:border-primary ${
              selectedEntityId === entity.id ? 'border-primary bg-primary/5' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="text-3xl">{entity.logo}</div>
              <div className="flex-1">
                <h4 className="font-semibold">{entity.name}</h4>
                <p className="text-sm text-muted-foreground capitalize">{entity.type}</p>
              </div>
              {selectedEntityId === entity.id && (
                <Check size={24} className="text-primary" weight="bold" />
              )}
            </div>
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        Can't find what you're looking for?{' '}
        <button className="text-primary hover:underline">Add new entity</button>
      </p>
    </div>
  )
}

function RatingStep({
  entity,
  rating,
  dimensionRatings,
  onRatingChange,
  onDimensionRatingChange,
}: {
  entity: Entity
  rating: number
  dimensionRatings: { dimension: string; rating: number }[]
  onRatingChange: (rating: number) => void
  onDimensionRatingChange: (dimension: string, rating: number) => void
}) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-4">Rate {entity.name}</h3>
        <div className="flex justify-center mb-2">
          <StarRating
            rating={rating}
            size={40}
            interactive
            onChange={onRatingChange}
          />
        </div>
        <p className="text-3xl font-bold text-primary">{rating.toFixed(1)}</p>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium">Dimension Ratings</h4>
        {dimensionRatings.map((dr) => (
          <div key={dr.dimension} className="space-y-2">
            <Label>{dr.dimension}</Label>
            <StarRating
              rating={dr.rating}
              size={24}
              interactive
              showNumber
              onChange={(r) => onDimensionRatingChange(dr.dimension, r)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function ExperienceStep({
  title,
  content,
  pros,
  cons,
  dateRange,
  onTitleChange,
  onContentChange,
  onProsChange,
  onConsChange,
  onDateRangeChange,
}: {
  title: string
  content: string
  pros: string[]
  cons: string[]
  dateRange?: { from: string; to: string }
  onTitleChange: (title: string) => void
  onContentChange: (content: string) => void
  onProsChange: (pros: string[]) => void
  onConsChange: (cons: string[]) => void
  onDateRangeChange: (dateRange: { from: string; to: string }) => void
}) {
  const [newPro, setNewPro] = useState('')
  const [newCon, setNewCon] = useState('')

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Review Title *</Label>
        <Input
          placeholder="Summarize your experience in one line"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Detailed Review *</Label>
        <Textarea
          placeholder="Share your detailed experience..."
          value={content}
          onChange={(e) => onContentChange(e.target.value)}
          rows={6}
        />
        <p className="text-xs text-muted-foreground">{content.length} characters</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Pros</Label>
          <div className="flex gap-2">
            <Input
              placeholder="Add a pro"
              value={newPro}
              onChange={(e) => setNewPro(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newPro.trim()) {
                  onProsChange([...pros, newPro.trim()])
                  setNewPro('')
                }
              }}
            />
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                if (newPro.trim()) {
                  onProsChange([...pros, newPro.trim()])
                  setNewPro('')
                }
              }}
            >
              <Plus size={20} />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {pros.map((pro, i) => (
              <Badge key={i} variant="secondary" className="gap-1">
                {pro}
                <button onClick={() => onProsChange(pros.filter((_, idx) => idx !== i))}>
                  <X size={14} />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Cons</Label>
          <div className="flex gap-2">
            <Input
              placeholder="Add a con"
              value={newCon}
              onChange={(e) => setNewCon(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newCon.trim()) {
                  onConsChange([...cons, newCon.trim()])
                  setNewCon('')
                }
              }}
            />
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                if (newCon.trim()) {
                  onConsChange([...cons, newCon.trim()])
                  setNewCon('')
                }
              }}
            >
              <Plus size={20} />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {cons.map((con, i) => (
              <Badge key={i} variant="secondary" className="gap-1">
                {con}
                <button onClick={() => onConsChange(cons.filter((_, idx) => idx !== i))}>
                  <X size={14} />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>From</Label>
          <Input
            type="month"
            value={dateRange?.from || ''}
            onChange={(e) =>
              onDateRangeChange({ from: e.target.value, to: dateRange?.to || '' })
            }
          />
        </div>
        <div className="space-y-2">
          <Label>To</Label>
          <Input
            type="month"
            value={dateRange?.to || ''}
            onChange={(e) =>
              onDateRangeChange({ from: dateRange?.from || '', to: e.target.value })
            }
          />
        </div>
      </div>
    </div>
  )
}

function MediaStep({
  media,
  onMediaChange,
}: {
  media: File[]
  onMediaChange: (media: File[]) => void
}) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      onMediaChange([...media, ...newFiles])
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <Label>Upload Media (Optional)</Label>
        <p className="text-sm text-muted-foreground mb-4">
          Add photos or videos to support your review (Max 10 files)
        </p>
      </div>

      <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileChange}
          className="hidden"
          id="media-upload"
          disabled={media.length >= 10}
        />
        <label htmlFor="media-upload" className="cursor-pointer">
          <Upload size={48} className="mx-auto mb-4 text-muted-foreground" />
          <p className="font-medium mb-1">Drag and drop or click to upload</p>
          <p className="text-sm text-muted-foreground">
            {media.length}/10 files uploaded
          </p>
        </label>
      </div>

      {media.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {media.map((file, i) => (
            <div key={i} className="relative group">
              <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
                <p className="text-sm text-center p-2">{file.name}</p>
              </div>
              <button
                onClick={() => onMediaChange(media.filter((_, idx) => idx !== i))}
                className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function VerificationStep({
  verificationDocs,
  onDocsChange,
}: {
  verificationDocs?: File[]
  onDocsChange: (docs: File[]) => void
}) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      onDocsChange(Array.from(e.target.files))
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex gap-3">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger>
                <Info size={20} className="text-primary" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">
                  Verified reviews are trusted more and rank higher in search results.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <div>
            <h4 className="font-medium mb-1">Why Verify?</h4>
            <p className="text-sm text-muted-foreground">
              Verified reviews build trust and help others make better decisions. Upload proof like
              offer letters, student IDs, or certificates.
            </p>
          </div>
        </div>
      </div>

      <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
        <input
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="hidden"
          id="verification-upload"
        />
        <label htmlFor="verification-upload" className="cursor-pointer">
          <Upload size={48} className="mx-auto mb-4 text-muted-foreground" />
          <p className="font-medium mb-1">Upload Verification Documents</p>
          <p className="text-sm text-muted-foreground">PDF, JPG, PNG accepted</p>
        </label>
      </div>

      {verificationDocs && verificationDocs.length > 0 && (
        <div className="space-y-2">
          {verificationDocs.map((file, i) => (
            <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
              <span className="text-sm">{file.name}</span>
              <button
                onClick={() => onDocsChange(verificationDocs.filter((_, idx) => idx !== i))}
                className="text-destructive"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      <Button variant="ghost" className="w-full" onClick={() => onDocsChange([])}>
        Skip Verification (Review will be marked as unverified)
      </Button>
    </div>
  )
}

function ReviewStep({ formData, entity }: { formData: ReviewFormData; entity: Entity }) {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Review Your Submission</h3>

      <div className="space-y-4 border rounded-lg p-6">
        <div className="flex items-center gap-4">
          <div className="text-4xl">{entity.logo}</div>
          <div>
            <h4 className="font-semibold text-lg">{entity.name}</h4>
            <p className="text-sm text-muted-foreground capitalize">{entity.type}</p>
          </div>
        </div>

        <div>
          <StarRating rating={formData.rating} size={24} showNumber />
        </div>

        <div>
          <h5 className="font-medium mb-1">{formData.title}</h5>
          <p className="text-sm text-muted-foreground">{formData.content}</p>
        </div>

        {formData.pros.length > 0 && (
          <div>
            <Label className="text-success">Pros</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.pros.map((pro, i) => (
                <Badge key={i} variant="secondary" className="bg-success/10 text-success">
                  {pro}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {formData.cons.length > 0 && (
          <div>
            <Label className="text-destructive">Cons</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.cons.map((con, i) => (
                <Badge key={i} variant="secondary" className="bg-destructive/10 text-destructive">
                  {con}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {formData.media.length > 0 && (
          <div>
            <Label>Media</Label>
            <p className="text-sm text-muted-foreground">{formData.media.length} files attached</p>
          </div>
        )}

        {formData.verificationDocs && formData.verificationDocs.length > 0 && (
          <div>
            <Label>Verification</Label>
            <p className="text-sm text-muted-foreground">
              {formData.verificationDocs.length} verification documents attached
            </p>
          </div>
        )}
      </div>

      <div className="flex items-start gap-2 p-4 bg-muted rounded-lg">
        <Checkbox id="terms" />
        <Label htmlFor="terms" className="text-sm cursor-pointer">
          I agree to the terms and conditions and confirm that this review is based on my genuine
          experience
        </Label>
      </div>
    </div>
  )
}
