import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { CirclesOverview } from '../circles/CirclesOverview'
import { MentorshipMatching } from '../circles/MentorshipMatching'

export function MyCircles() {
  const [activeTab, setActiveTab] = useState<'circles' | 'mentorship'>('circles')

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Community & Networking</h1>
        <p className="text-muted-foreground">
          Connect with like-minded individuals and find mentors
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'circles' | 'mentorship')}>
        <TabsList>
          <TabsTrigger value="circles">Circles</TabsTrigger>
          <TabsTrigger value="mentorship">Mentorship</TabsTrigger>
        </TabsList>

        <TabsContent value="circles" className="mt-0">
          <CirclesOverview />
        </TabsContent>

        <TabsContent value="mentorship" className="mt-0">
          <MentorshipMatching />
        </TabsContent>
      </Tabs>
    </div>
  )
}
