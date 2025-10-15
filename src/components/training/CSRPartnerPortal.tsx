import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  TrendUp, 
  Users, 
  Briefcase, 
  CurrencyInr,
  Download,
  Building,
  CheckCircle,
  ArrowLeft
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface CSRPartnerPortalProps {
  onBack: () => void
}

export function CSRPartnerPortal({ onBack }: CSRPartnerPortalProps) {
  const impactMetrics = [
    { label: 'Students Trained', value: '487', change: '+52 this year', icon: Users },
    { label: 'Businesses Started', value: '124', change: '+18 this quarter', icon: Briefcase },
    { label: 'Jobs Created', value: '892', change: 'Estimated', icon: TrendUp },
    { label: 'Economic Value', value: '₹48 Cr', change: 'Generated', icon: CurrencyInr },
  ]

  const recentOutcomes = [
    { name: 'Priya Sharma', business: 'EcoPackaging Solutions', revenue: '₹2.5 Cr', jobs: 12 },
    { name: 'Rahul Verma', business: 'SkillUp Academy', revenue: '₹1.8 Cr', jobs: 8 },
    { name: 'Anita Desai', business: 'FarmFresh Connect', revenue: '₹3.2 Cr', jobs: 15 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Badge variant="secondary">CSR Partner Portal</Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Impact Dashboard</h1>
          <p className="text-muted-foreground">Your CSR contribution is transforming lives</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {impactMetrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <metric.icon className="h-4 w-4 text-muted-foreground" />
                    {metric.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-1">{metric.value}</div>
                  <p className="text-xs text-muted-foreground">{metric.change}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>ROI Calculator</CardTitle>
              <CardDescription>Your investment's economic impact</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">CSR Investment</p>
                  <p className="text-2xl font-bold">₹50 Lakhs</p>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Economic Value</p>
                  <p className="text-2xl font-bold text-primary">₹48 Cr</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Impact Multiplier</span>
                  <span className="font-bold text-success">96x</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Cost per Student</span>
                  <span className="font-medium">₹10,267</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Average Business Revenue</span>
                  <span className="font-medium">₹2.4 Cr</span>
                </div>
              </div>

              <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                <p className="text-sm font-medium text-success mb-1">
                  <CheckCircle className="inline h-4 w-4 mr-1" />
                  Exceeds CSR Compliance Requirements
                </p>
                <p className="text-xs text-muted-foreground">
                  Meeting Section 135 of Companies Act, 2013
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Success Stories</CardTitle>
              <CardDescription>Entrepreneurs trained through your support</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentOutcomes.map((outcome, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{outcome.name}</p>
                      <p className="text-sm text-muted-foreground">{outcome.business}</p>
                    </div>
                    <Badge variant="secondary">{outcome.revenue}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{outcome.jobs} jobs created</span>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">View All Stories</Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Branding Benefits</CardTitle>
              <CardDescription>How your company is recognized</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Building className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Logo on Website</p>
                  <p className="text-sm text-muted-foreground">Displayed on training program page</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Co-branded Certificates</p>
                  <p className="text-sm text-muted-foreground">Your logo on all student certificates</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <TrendUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Case Studies</p>
                  <p className="text-sm text-muted-foreground">Featured in impact reports and media</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Compliance Reports</CardTitle>
              <CardDescription>Download reports for CSR audits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" />
                Annual Impact Report 2023-24
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" />
                Quarterly Progress Report Q4
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" />
                CSR Compliance Certificate
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="mr-2 h-4 w-4" />
                Student Success Metrics
              </Button>

              <Separator className="my-4" />

              <div className="bg-muted/50 rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Need custom reports for your board meeting?
                </p>
                <Button size="sm">Request Custom Report</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
