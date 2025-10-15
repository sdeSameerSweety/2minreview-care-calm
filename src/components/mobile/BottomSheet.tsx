import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { X } from '@phosphor-icons/react'

interface BottomSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  children: React.ReactNode
  showHandle?: boolean
}

export function BottomSheet({ 
  open, 
  onOpenChange, 
  title, 
  description,
  children,
  showHandle = true
}: BottomSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="bottom" 
        className="rounded-t-2xl max-h-[85vh] overflow-auto p-0"
      >
        {showHandle && (
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-12 h-1.5 bg-muted rounded-full" />
          </div>
        )}
        
        {(title || description) && (
          <SheetHeader className="px-6 pb-4 pt-2 text-left">
            {title && (
              <div className="flex items-center justify-between">
                <SheetTitle>{title}</SheetTitle>
                <button
                  onClick={() => onOpenChange(false)}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            {description && (
              <SheetDescription>{description}</SheetDescription>
            )}
          </SheetHeader>
        )}
        
        <div className="px-6 pb-6">
          {children}
        </div>
      </SheetContent>
    </Sheet>
  )
}
