import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ShieldCheck, Download, Cookie } from '@phosphor-icons/react'
import { DataPrivacyManagement } from './DataPrivacyManagement'
import { ConsentManagement } from './ConsentManagement'

export function PrivacySettings() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Privacy & Data</h2>
        <p className="text-muted-foreground">
          Manage your data privacy preferences and rights under DPDP Act
        </p>
      </div>
      
      <Tabs defaultValue="data" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="data" className="flex items-center gap-2">
            <Download size={16} />
            <span className="hidden sm:inline">Your Data</span>
          </TabsTrigger>
          <TabsTrigger value="consent" className="flex items-center gap-2">
            <Cookie size={16} />
            <span className="hidden sm:inline">Consent</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="data" className="space-y-4">
          <DataPrivacyManagement />
        </TabsContent>
        
        <TabsContent value="consent" className="space-y-4">
          <ConsentManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}
