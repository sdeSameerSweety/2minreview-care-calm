import { Check, X } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface Feature {
  category: string
  items: {
    name: string
    free: boolean | string
    student: boolean | string
    professional: boolean | string
    enterprise: boolean | string
  }[]
}

const features: Feature[] = [
  {
    category: 'Content Access',
    items: [
      { name: 'Reviews & Ratings', free: '40%', student: '100%', professional: '100%', enterprise: '100%' },
      { name: 'College Information', free: '40%', student: '100%', professional: '100%', enterprise: '100%' },
      { name: 'Career Guides', free: 'Limited', student: 'Full', professional: 'Full', enterprise: 'Full' },
      { name: 'Resource Downloads', free: false, student: true, professional: true, enterprise: true },
    ]
  },
  {
    category: 'AI Assistant',
    items: [
      { name: 'Text Queries per Month', free: '2', student: '10', professional: 'Unlimited', enterprise: 'Unlimited' },
      { name: 'Voice Conversations per Month', free: '0', student: '2', professional: '10', enterprise: 'Unlimited' },
      { name: 'AI Career Roadmaps', free: false, student: false, professional: true, enterprise: true },
      { name: 'Business AI Consultant', free: false, student: false, professional: false, enterprise: true },
    ]
  },
  {
    category: 'Community & Networking',
    items: [
      { name: 'Join Public Circles', free: true, student: true, professional: true, enterprise: true },
      { name: 'Join Premium Circles', free: false, student: true, professional: true, enterprise: true },
      { name: 'Mentorship Matching', free: false, student: false, professional: true, enterprise: true },
      { name: 'Entrepreneur Circles', free: false, student: false, professional: false, enterprise: true },
    ]
  },
  {
    category: 'Career Services',
    items: [
      { name: 'Job Board Access', free: 'Basic', student: 'Full', professional: 'Full', enterprise: 'Full' },
      { name: 'Job Referrals', free: false, student: false, professional: true, enterprise: true },
      { name: 'Resume Review', free: false, student: false, professional: true, enterprise: true },
      { name: 'Marketplace Boost', free: false, student: false, professional: false, enterprise: true },
    ]
  },
  {
    category: 'Support & Features',
    items: [
      { name: 'Email Support', free: 'Standard', student: 'Priority', professional: 'Priority', enterprise: '24/7' },
      { name: 'Team Accounts', free: false, student: false, professional: false, enterprise: '5 accounts' },
      { name: 'Account Manager', free: false, student: false, professional: false, enterprise: true },
      { name: 'Custom Integrations', free: false, student: false, professional: false, enterprise: true },
    ]
  }
]

const renderValue = (value: boolean | string) => {
  if (typeof value === 'boolean') {
    return value ? (
      <Check className="w-5 h-5 text-success mx-auto" weight="bold" />
    ) : (
      <X className="w-5 h-5 text-muted-foreground mx-auto" weight="bold" />
    )
  }
  return <span className="text-sm text-center block">{value}</span>
}

export function FeatureComparison() {
  return (
    <Card className="p-8">
      <h2 className="text-3xl font-bold text-center mb-8">Feature Comparison</h2>

      <Accordion type="multiple" defaultValue={['Content Access', 'AI Assistant']} className="w-full">
        {features.map((feature) => (
          <AccordionItem key={feature.category} value={feature.category}>
            <AccordionTrigger className="text-lg font-semibold">
              {feature.category}
            </AccordionTrigger>
            <AccordionContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Feature</th>
                      <th className="text-center py-3 px-4 font-semibold">Free</th>
                      <th className="text-center py-3 px-4 font-semibold">Student</th>
                      <th className="text-center py-3 px-4 font-semibold">Professional</th>
                      <th className="text-center py-3 px-4 font-semibold">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody>
                    {feature.items.map((item, idx) => (
                      <tr key={idx} className="border-b last:border-0">
                        <td className="py-3 px-4">{item.name}</td>
                        <td className="py-3 px-4">{renderValue(item.free)}</td>
                        <td className="py-3 px-4">{renderValue(item.student)}</td>
                        <td className="py-3 px-4">{renderValue(item.professional)}</td>
                        <td className="py-3 px-4">{renderValue(item.enterprise)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  )
}
