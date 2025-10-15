import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowRight, Check } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface OnboardingSlide {
  title: string
  description: string
  image: string
  icon: React.ReactNode
}

interface MobileOnboardingProps {
  slides: OnboardingSlide[]
  onComplete: () => void
  onSkip?: () => void
}

export function MobileOnboarding({ slides, onComplete, onSkip }: MobileOnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(1)

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1)
      setCurrentSlide(currentSlide + 1)
    } else {
      onComplete()
    }
  }

  const handleSkip = () => {
    if (onSkip) {
      onSkip()
    } else {
      onComplete()
    }
  }

  const handleDotClick = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1)
    setCurrentSlide(index)
  }

  const isLastSlide = currentSlide === slides.length - 1

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col safe-area">
      <div className="flex items-center justify-between p-4">
        <div className="w-16" />
        {!isLastSlide && (
          <Button
            variant="ghost"
            onClick={handleSkip}
            className="text-muted-foreground"
          >
            Skip
          </Button>
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="flex flex-col items-center text-center w-full max-w-sm"
          >
            <div className="w-32 h-32 mb-8 bg-primary/10 rounded-full flex items-center justify-center">
              <div className="text-primary scale-150">
                {slides[currentSlide].icon}
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">
              {slides[currentSlide].title}
            </h2>

            <p className="text-muted-foreground text-base leading-relaxed">
              {slides[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center gap-6 pb-8 px-6">
        <div className="flex items-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === currentSlide 
                  ? "w-8 bg-primary" 
                  : "w-2 bg-muted-foreground/30"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <Button
          onClick={handleNext}
          size="lg"
          className="w-full max-w-sm"
        >
          {isLastSlide ? (
            <>
              Get Started
              <Check className="ml-2 w-5 h-5" />
            </>
          ) : (
            <>
              Next
              <ArrowRight className="ml-2 w-5 h-5" />
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
