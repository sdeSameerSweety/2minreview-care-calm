import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Quotes, Play, CaretLeft, CaretRight } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

const stories = [
  {
    name: 'Priya Sharma',
    initials: 'PS',
    business: 'EcoPackaging Solutions',
    revenue: '₹2.5 Cr',
    timeline: '18 months',
    quote: 'The program gave me the framework to turn my eco-friendly packaging idea into a thriving business. The mentorship was invaluable.',
    city: 'Bangalore',
    batch: 'Batch 8',
    image: null
  },
  {
    name: 'Rahul Verma',
    initials: 'RV',
    business: 'SkillUp Academy',
    revenue: '₹1.8 Cr',
    timeline: '14 months',
    quote: 'From zero coding knowledge to running an ed-tech startup. The structured curriculum and peer support made all the difference.',
    city: 'Mumbai',
    batch: 'Batch 7',
    image: null
  },
  {
    name: 'Anita Desai',
    initials: 'AD',
    business: 'FarmFresh Connect',
    revenue: '₹3.2 Cr',
    timeline: '22 months',
    quote: 'I learned how to connect farmers directly to consumers. The program taught me business fundamentals I never knew existed.',
    city: 'Pune',
    batch: 'Batch 6',
    image: null
  },
  {
    name: 'Vikram Singh',
    initials: 'VS',
    business: 'HealthTech India',
    revenue: '₹4.1 Cr',
    timeline: '24 months',
    quote: 'The capstone project became my actual business plan. Two years later, we\'re serving 50,000+ patients monthly.',
    city: 'Delhi',
    batch: 'Batch 5',
    image: null
  }
]

export function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [videoOpen, setVideoOpen] = useState(false)

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length)
  }

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length)
  }

  const currentStory = stories[currentIndex]

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real entrepreneurs who transformed their ideas into thriving businesses
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden">
                  <CardContent className="p-8 md:p-12">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <Avatar className="h-32 w-32 border-4 border-primary/20">
                            <AvatarImage src={currentStory.image || undefined} />
                            <AvatarFallback className="text-3xl font-semibold bg-primary/10">
                              {currentStory.initials}
                            </AvatarFallback>
                          </Avatar>
                          <button
                            onClick={() => setVideoOpen(true)}
                            className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 hover:opacity-100 transition-opacity group"
                          >
                            <Play className="h-12 w-12 text-white group-hover:scale-110 transition-transform" weight="fill" />
                          </button>
                        </div>
                      </div>

                      <div className="flex-1">
                        <Quotes className="h-8 w-8 text-primary/30 mb-4" weight="fill" />
                        
                        <p className="text-lg md:text-xl italic text-foreground mb-6">
                          "{currentStory.quote}"
                        </p>

                        <div className="space-y-3">
                          <div>
                            <h3 className="text-xl font-bold">{currentStory.name}</h3>
                            <p className="text-muted-foreground">{currentStory.business}</p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">
                              {currentStory.batch}
                            </Badge>
                            <Badge variant="secondary">
                              {currentStory.city}
                            </Badge>
                          </div>

                          <div className="pt-4 border-t">
                            <div className="flex gap-6 text-sm">
                              <div>
                                <p className="text-muted-foreground">Revenue</p>
                                <p className="text-2xl font-bold text-success">{currentStory.revenue}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Timeline</p>
                                <p className="text-2xl font-bold text-primary">{currentStory.timeline}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevStory}
                className="rounded-full"
              >
                <CaretLeft className="h-5 w-5" />
              </Button>

              <div className="flex items-center gap-2">
                {stories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex 
                        ? 'w-8 bg-primary' 
                        : 'w-2 bg-border hover:bg-primary/50'
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextStory}
                className="rounded-full"
              >
                <CaretRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{currentStory.name}'s Success Story</DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Play className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Video testimonial would play here</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
