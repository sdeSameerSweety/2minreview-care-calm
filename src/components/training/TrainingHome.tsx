import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { TrainingTimeline } from './TrainingTimeline'
import { SuccessStories } from './SuccessStories'
import { UpcomingBatches } from './UpcomingBatches'
import { CSRPartners } from './CSRPartners'
import { 
  Rocket, 
  TrendUp, 
  GraduationCap, 
  CurrencyInr,
  Users,
  Certificate
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface TrainingHomeProps {
  onApplyClick: () => void
}

export function TrainingHome({ onApplyClick }: TrainingHomeProps) {
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null)

  const valueProps = [
    {
      icon: TrendUp,
      title: '90% Startups Fail',
      description: 'Due to lack of proper training and guidance. We bridge this gap with structured learning.'
    },
    {
      icon: Users,
      title: 'Learn from Successful Entrepreneurs',
      description: 'Mentors who have built ₹1-10 Cr revenue businesses share real-world insights.'
    },
    {
      icon: CurrencyInr,
      title: 'Free Forever',
      description: 'Fully funded by CSR partners. No fees, no equity, no hidden costs.'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/5 to-success/10 py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDAsIDAsIDAsIDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-40" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="flex justify-center gap-3 mb-6 flex-wrap">
              <Badge variant="secondary" className="px-4 py-2">
                <Certificate className="mr-2 h-4 w-4" />
                CSR-Funded
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                No Equity
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                100% Free
              </Badge>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-success bg-clip-text text-transparent">
              Turn Your Idea Into a ₹1 Cr Business
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Free 10-week entrepreneurship training program designed for aspiring entrepreneurs
            </p>

            <div className="flex justify-center gap-4 flex-wrap">
              <Button 
                size="lg" 
                onClick={onApplyClick}
                className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <Rocket className="mr-2 h-5 w-5" />
                Apply Now
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-lg px-8 py-6"
              >
                <GraduationCap className="mr-2 h-5 w-5" />
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why This Program?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We've designed this program to address the critical gaps that cause most startups to fail
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {valueProps.map((prop, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mb-4 inline-flex p-3 bg-primary/10 rounded-lg w-fit">
                      <prop.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{prop.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{prop.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              10-Week Program Structure
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive journey from idea to execution
            </p>
          </div>

          <TrainingTimeline 
            selectedWeek={selectedWeek}
            onWeekSelect={setSelectedWeek}
          />
        </div>
      </section>

      <Separator />

      <SuccessStories />

      <Separator />

      <UpcomingBatches onApplyClick={onApplyClick} />

      <Separator />

      <CSRPartners />
    </div>
  )
}
