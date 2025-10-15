import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  Brain,
  Microphone,
  Path,
  ChartLine,
  Crown,
  X,
  Sidebar as SidebarIcon
} from '@phosphor-icons/react'
import { ChatInterface } from './ChatInterface'
import { ChatHistory } from './ChatHistory'
import { VoiceMode } from './VoiceMode'
import { RoadmapGenerator } from './RoadmapGenerator'
import { RoadmapView } from './RoadmapView'
import { UpgradeModal } from './UpgradeModal'
import { useAIAssistant } from '@/lib/ai-assistant'

export function AIAssistantInterface() {
  const {
    activeConversationId,
    createConversation,
    textLimit,
    voiceLimit,
    textQueriesRemaining,
    voiceQueriesRemaining,
    userTier,
    roadmaps,
    aiUsage
  } = useAIAssistant()

  const [voiceModeOpen, setVoiceModeOpen] = useState(false)
  const [voiceLanguage, setVoiceLanguage] = useState<'en' | 'hi'>('en')
  const [roadmapGeneratorOpen, setRoadmapGeneratorOpen] = useState(false)
  const [selectedRoadmap, setSelectedRoadmap] = useState<string | null>(null)
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false)
  const [upgradeLimitType, setUpgradeLimitType] = useState<'text' | 'voice'>('text')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeTab, setActiveTab] = useState('chat')

  const textProgress = ((aiUsage?.textQueriesUsed || 0) / textLimit) * 100
  const voiceProgress = ((aiUsage?.voiceConversationsUsed || 0) / voiceLimit) * 100

  const handleNewChat = () => {
    createConversation()
    setActiveTab('chat')
  }

  const handleVoiceMode = () => {
    if (voiceQueriesRemaining <= 0) {
      setUpgradeLimitType('voice')
      setUpgradeModalOpen(true)
    } else {
      setVoiceModeOpen(true)
    }
  }

  const handleRoadmapCreated = (roadmapId: string) => {
    setSelectedRoadmap(roadmapId)
    setActiveTab('roadmaps')
  }

  const selectedRoadmapData = roadmaps.find(r => r.id === selectedRoadmap)

  return (
    <div className="h-full flex flex-col lg:flex-row gap-0">
      <div
        className={`lg:border-r bg-muted/30 transition-all duration-300 ${
          sidebarCollapsed ? 'lg:w-0 overflow-hidden' : 'lg:w-80'
        }`}
      >
        <div className="h-full flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold flex items-center gap-2">
                <Brain size={24} weight="duotone" className="text-primary" />
                AI Assistant
              </h2>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <X size={20} />
              </Button>
            </div>
            
            {userTier === 'premium' && (
              <Badge className="w-full justify-center gap-1 bg-gradient-to-r from-primary to-secondary">
                <Crown size={14} weight="fill" />
                Premium
              </Badge>
            )}
          </div>

          <div className="flex-1 overflow-hidden">
            <ChatHistory />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0">
        <div className="border-b bg-background">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className={sidebarCollapsed ? '' : 'lg:hidden'}
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <SidebarIcon size={20} />
              </Button>
              <h3 className="font-semibold">AI Career Coach</h3>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleVoiceMode}
                className="gap-2"
              >
                <Microphone size={16} weight="fill" />
                <span className="hidden sm:inline">Voice</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRoadmapGeneratorOpen(true)}
                className="gap-2"
              >
                <Path size={16} weight="duotone" />
                <span className="hidden sm:inline">Create Roadmap</span>
              </Button>
              {userTier === 'free' && (
                <Button
                  size="sm"
                  onClick={() => setUpgradeModalOpen(true)}
                  className="gap-2"
                >
                  <Crown size={16} weight="fill" />
                  Upgrade
                </Button>
              )}
            </div>
          </div>

          {userTier === 'free' && (
            <div className="px-4 pb-3 space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Text Queries</span>
                <span>{textQueriesRemaining} / {textLimit} remaining</span>
              </div>
              <Progress value={textProgress} className="h-1.5" />
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Voice Queries</span>
                <span>{voiceQueriesRemaining} / {voiceLimit} remaining</span>
              </div>
              <Progress value={voiceProgress} className="h-1.5" />
            </div>
          )}
        </div>

        <div className="flex-1 min-h-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <div className="border-b px-4">
              <TabsList className="h-12">
                <TabsTrigger value="chat" className="gap-2">
                  <Brain size={16} weight="duotone" />
                  Chat
                </TabsTrigger>
                <TabsTrigger value="roadmaps" className="gap-2">
                  <Path size={16} weight="duotone" />
                  Roadmaps ({roadmaps.length})
                </TabsTrigger>
                <TabsTrigger value="insights" className="gap-2">
                  <ChartLine size={16} weight="duotone" />
                  Insights
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="flex-1 min-h-0">
              <TabsContent value="chat" className="h-full m-0 data-[state=active]:flex data-[state=active]:flex-col">
                {!activeConversationId ? (
                  <div className="flex-1 flex items-center justify-center p-8">
                    <Card className="max-w-md text-center">
                      <CardContent className="p-8 space-y-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto">
                          <Brain size={32} weight="duotone" className="text-primary" />
                        </div>
                        <h3 className="text-xl font-bold">Start a Conversation</h3>
                        <p className="text-muted-foreground">
                          Begin chatting with your AI career coach to get personalized guidance
                        </p>
                        <Button onClick={handleNewChat} className="gap-2">
                          <Brain size={18} weight="duotone" />
                          New Chat
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <ChatInterface conversationId={activeConversationId} />
                )}
              </TabsContent>

              <TabsContent value="roadmaps" className="h-full m-0 p-6 overflow-y-auto">
                {roadmaps.length === 0 ? (
                  <Card className="max-w-md mx-auto text-center">
                    <CardContent className="p-8 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto">
                        <Path size={32} weight="duotone" className="text-primary" />
                      </div>
                      <h3 className="text-xl font-bold">No Roadmaps Yet</h3>
                      <p className="text-muted-foreground">
                        Create your first career roadmap to get started
                      </p>
                      <Button onClick={() => setRoadmapGeneratorOpen(true)} className="gap-2">
                        <Path size={18} weight="duotone" />
                        Create Roadmap
                      </Button>
                    </CardContent>
                  </Card>
                ) : selectedRoadmapData ? (
                  <div className="max-w-4xl mx-auto">
                    <Button
                      variant="ghost"
                      onClick={() => setSelectedRoadmap(null)}
                      className="mb-4"
                    >
                      ← Back to all roadmaps
                    </Button>
                    <RoadmapView roadmap={selectedRoadmapData} />
                  </div>
                ) : (
                  <div className="max-w-4xl mx-auto space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">Your Roadmaps</h3>
                      <Button onClick={() => setRoadmapGeneratorOpen(true)} size="sm" className="gap-2">
                        <Path size={16} weight="duotone" />
                        New Roadmap
                      </Button>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      {roadmaps.map(roadmap => (
                        <Card
                          key={roadmap.id}
                          className="cursor-pointer hover:shadow-lg transition-shadow"
                          onClick={() => setSelectedRoadmap(roadmap.id)}
                        >
                          <CardHeader>
                            <CardTitle className="text-base flex items-start gap-2">
                              <Path size={20} weight="duotone" className="text-primary flex-shrink-0 mt-0.5" />
                              <span className="flex-1">{roadmap.targetRole}</span>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              From: {roadmap.currentState}
                            </p>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>{roadmap.phases.length} phases</span>
                              <span>
                                {roadmap.phases.filter(p => p.completed).length} completed
                              </span>
                            </div>
                            <Progress
                              value={(roadmap.phases.filter(p => p.completed).length / roadmap.phases.length) * 100}
                              className="h-1.5"
                            />
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="insights" className="h-full m-0 p-6 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                  <Card>
                    <CardContent className="p-8 text-center">
                      <ChartLine size={48} weight="duotone" className="text-primary mx-auto mb-4" />
                      <h3 className="text-xl font-bold mb-2">AI Insights Coming Soon</h3>
                      <p className="text-muted-foreground">
                        Track your progress, view analytics, and get personalized recommendations
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>

      <VoiceMode
        open={voiceModeOpen}
        onClose={() => setVoiceModeOpen(false)}
        language={voiceLanguage}
        onLanguageToggle={() => setVoiceLanguage(prev => prev === 'en' ? 'hi' : 'en')}
      />

      <RoadmapGenerator
        open={roadmapGeneratorOpen}
        onClose={() => setRoadmapGeneratorOpen(false)}
        onRoadmapCreated={handleRoadmapCreated}
      />

      <UpgradeModal
        open={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
        limitType={upgradeLimitType}
      />
    </div>
  )
}
