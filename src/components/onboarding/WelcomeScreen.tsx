import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { CheckCircle, Sparkle } from '@phosphor-icons/react'
import confetti from 'canvas-confetti'

interface WelcomeScreenProps {
  userName: string
  onComplete: () => void
  onTakeTour: () => void
}

export function WelcomeScreen({ userName, onComplete, onTakeTour }: WelcomeScreenProps) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
      
      const duration = 3000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)
        
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        })
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        })
      }, 250)

      return () => clearInterval(interval)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-8 text-center py-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', duration: 0.6, delay: 0.2 }}
        className="flex justify-center"
      >
        <div className="relative">
          <CheckCircle size={96} weight="fill" className="text-success" />
          <motion.div
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute -top-2 -right-2"
          >
            <Sparkle size={32} weight="fill" className="text-secondary" />
          </motion.div>
        </div>
      </motion.div>

      {showContent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">
              Welcome, {userName}! 🎉
            </h2>
            <p className="text-xl text-muted-foreground">
              Your Dashboard is Ready
            </p>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground max-w-md mx-auto"
          >
            You're all set to explore authentic reviews, get AI-powered guidance, and connect with our vibrant community.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="space-y-3 pt-6"
          >
            <Button onClick={onTakeTour} size="lg" className="w-full max-w-xs">
              Take a Quick Tour
            </Button>
            <Button
              onClick={onComplete}
              variant="outline"
              size="lg"
              className="w-full max-w-xs"
            >
              Skip Tour, Go to Dashboard
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="pt-8 space-y-3"
          >
            <p className="text-sm font-semibold text-muted-foreground">
              What's Next?
            </p>
            <div className="grid gap-3 max-w-md mx-auto text-left">
              {[
                'Explore verified reviews from real users',
                'Get personalized AI career guidance',
                'Connect with students, professionals & entrepreneurs',
                'Share your own experiences and help others',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <CheckCircle size={20} weight="fill" className="text-primary mt-0.5 shrink-0" />
                  <p className="text-sm">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
