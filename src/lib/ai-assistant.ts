import { useKV } from '@github/spark/hooks'

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
  conversationId: string
  helpful?: boolean
}

export interface Conversation {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: number
  updatedAt: number
}

export interface VoiceConversation {
  id: string
  transcript: string
  response: string
  timestamp: number
  language: 'en' | 'hi'
  duration: number
}

export interface AIUsage {
  textQueriesUsed: number
  voiceConversationsUsed: number
  lastResetDate: string
}

export interface Roadmap {
  id: string
  currentState: string
  targetRole: string
  timeAvailable: number
  learningStyles: string[]
  phases: RoadmapPhase[]
  createdAt: number
}

export interface RoadmapPhase {
  title: string
  duration: string
  goals: string[]
  resources: string[]
  completed: boolean
}

export interface AIInsights {
  topTopics: { topic: string; count: number }[]
  progressData: { date: string; queries: number }[]
  recommendationsCompleted: string[]
}

export const FREE_TEXT_LIMIT = 50
export const FREE_VOICE_LIMIT = 5
export const PREMIUM_TEXT_LIMIT = 999999
export const PREMIUM_VOICE_LIMIT = 999999

export function useAIAssistant() {
  const [conversations, setConversations] = useKV<Conversation[]>('ai_conversations', [])
  const [activeConversationId, setActiveConversationId] = useKV<string | null>('active_conversation_id', null)
  const [voiceConversations, setVoiceConversations] = useKV<VoiceConversation[]>('voice_conversations', [])
  const [aiUsage, setAIUsage] = useKV<AIUsage>('ai_usage', {
    textQueriesUsed: 0,
    voiceConversationsUsed: 0,
    lastResetDate: new Date().toISOString()
  })
  const [roadmaps, setRoadmaps] = useKV<Roadmap[]>('career_roadmaps', [])
  const [userTier] = useKV<'free' | 'premium'>('user_tier', 'free')

  const textLimit = userTier === 'free' ? FREE_TEXT_LIMIT : PREMIUM_TEXT_LIMIT
  const voiceLimit = userTier === 'free' ? FREE_VOICE_LIMIT : PREMIUM_VOICE_LIMIT

  const textQueriesRemaining = textLimit - (aiUsage?.textQueriesUsed || 0)
  const voiceQueriesRemaining = voiceLimit - (aiUsage?.voiceConversationsUsed || 0)

  const checkAndResetUsage = () => {
    const now = new Date()
    const lastReset = new Date(aiUsage?.lastResetDate || now)
    
    if (now.getMonth() !== lastReset.getMonth() || now.getFullYear() !== lastReset.getFullYear()) {
      setAIUsage({
        textQueriesUsed: 0,
        voiceConversationsUsed: 0,
        lastResetDate: now.toISOString()
      })
      return true
    }
    return false
  }

  const createConversation = (title: string = 'New Conversation') => {
    const newConversation: Conversation = {
      id: `conv_${Date.now()}`,
      title,
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    }
    
    setConversations((current) => [newConversation, ...(current || [])])
    setActiveConversationId(newConversation.id)
    return newConversation
  }

  const deleteConversation = (conversationId: string) => {
    setConversations((current) => (current || []).filter(c => c.id !== conversationId))
    if (activeConversationId === conversationId) {
      setActiveConversationId(null)
    }
  }

  const addMessage = async (content: string, conversationId?: string) => {
    checkAndResetUsage()

    if (textQueriesRemaining <= 0) {
      throw new Error('TEXT_LIMIT_REACHED')
    }

    const convId = conversationId || activeConversationId
    if (!convId) {
      const newConv = createConversation()
      return addMessage(content, newConv.id)
    }

    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
      conversationId: convId
    }

    setConversations((current) => {
      const conversations = current || []
      return conversations.map(conv => {
        if (conv.id === convId) {
          return {
            ...conv,
            messages: [...conv.messages, userMessage],
            updatedAt: Date.now(),
            title: conv.messages.length === 0 ? content.slice(0, 50) : conv.title
          }
        }
        return conv
      })
    })

    try {
      const conversation = (conversations || []).find(c => c.id === convId)
      const context = conversation?.messages.slice(-5).map(m => `${m.role}: ${m.content}`).join('\n') || ''
      
      const promptText = `You are a career guidance AI assistant for 2minreview, India's trusted career transformation platform. You help students, professionals, and entrepreneurs with career decisions, college selection, exam preparation, skill development, and career transitions.

Previous context:
${context}

User question: ${content}

Provide a helpful, detailed, and actionable response. Use markdown formatting when appropriate. Be encouraging and supportive.`

      const response = await window.spark.llm(promptText, 'gpt-4o-mini')

      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        content: response,
        timestamp: Date.now(),
        conversationId: convId
      }

      setConversations((current) => {
        const conversations = current || []
        return conversations.map(conv => {
          if (conv.id === convId) {
            return {
              ...conv,
              messages: [...conv.messages, assistantMessage],
              updatedAt: Date.now()
            }
          }
          return conv
        })
      })

      setAIUsage((current) => {
        const curr = current || { textQueriesUsed: 0, voiceConversationsUsed: 0, lastResetDate: new Date().toISOString() }
        return {
          textQueriesUsed: curr.textQueriesUsed + 1,
          voiceConversationsUsed: curr.voiceConversationsUsed,
          lastResetDate: curr.lastResetDate
        }
      })

      return assistantMessage
    } catch (error) {
      throw error
    }
  }

  const markMessageHelpful = (messageId: string, helpful: boolean) => {
    setConversations((current) => {
      const conversations = current || []
      return conversations.map(conv => ({
        ...conv,
        messages: conv.messages.map(msg => 
          msg.id === messageId ? { ...msg, helpful } : msg
        )
      }))
    })
  }

  const createVoiceConversation = async (transcript: string, language: 'en' | 'hi' = 'en') => {
    checkAndResetUsage()

    if (voiceQueriesRemaining <= 0) {
      throw new Error('VOICE_LIMIT_REACHED')
    }

    try {
      const promptText = `You are a career guidance AI assistant for 2minreview. A user asked via voice: "${transcript}". Provide a concise, helpful response suitable for voice output (2-3 sentences max). ${language === 'hi' ? 'Respond in Hindi if the question was in Hindi.' : ''}`

      const response = await window.spark.llm(promptText, 'gpt-4o-mini')

      const voiceConv: VoiceConversation = {
        id: `voice_${Date.now()}`,
        transcript,
        response,
        timestamp: Date.now(),
        language,
        duration: 0
      }

      setVoiceConversations((current) => [voiceConv, ...(current || [])])
      setAIUsage((current) => {
        const curr = current || { textQueriesUsed: 0, voiceConversationsUsed: 0, lastResetDate: new Date().toISOString() }
        return {
          textQueriesUsed: curr.textQueriesUsed,
          voiceConversationsUsed: curr.voiceConversationsUsed + 1,
          lastResetDate: curr.lastResetDate
        }
      })

      return voiceConv
    } catch (error) {
      throw error
    }
  }

  const generateRoadmap = async (data: {
    currentState: string
    targetRole: string
    timeAvailable: number
    learningStyles: string[]
  }) => {
    checkAndResetUsage()

    if (textQueriesRemaining <= 0) {
      throw new Error('TEXT_LIMIT_REACHED')
    }

    try {
      const promptText = `Generate a detailed career roadmap for:
- Current State: ${data.currentState}
- Target Role: ${data.targetRole}
- Time Available: ${data.timeAvailable} hours/week
- Learning Styles: ${data.learningStyles.join(', ')}

Provide a JSON object with the following structure:
{
  "phases": [
    {
      "title": "Phase name",
      "duration": "timeframe",
      "goals": ["goal1", "goal2"],
      "resources": ["resource1", "resource2"]
    }
  ]
}

Create 4-6 phases covering the full journey from current state to target role.`

      const response = await window.spark.llm(promptText, 'gpt-4o-mini', true)
      const roadmapData = JSON.parse(response)

      const roadmap: Roadmap = {
        id: `roadmap_${Date.now()}`,
        ...data,
        phases: roadmapData.phases.map((p: Omit<RoadmapPhase, 'completed'>) => ({
          ...p,
          completed: false
        })),
        createdAt: Date.now()
      }

      setRoadmaps((current) => [roadmap, ...(current || [])])
      setAIUsage((current) => {
        const curr = current || { textQueriesUsed: 0, voiceConversationsUsed: 0, lastResetDate: new Date().toISOString() }
        return {
          textQueriesUsed: curr.textQueriesUsed + 1,
          voiceConversationsUsed: curr.voiceConversationsUsed,
          lastResetDate: curr.lastResetDate
        }
      })

      return roadmap
    } catch (error) {
      throw error
    }
  }

  const getAIInsights = (): AIInsights => {
    const allMessages = (conversations || []).flatMap(c => c.messages)
    const userMessages = allMessages.filter(m => m.role === 'user')

    const topicCounts: Record<string, number> = {}
    userMessages.forEach(msg => {
      const topics = extractTopics(msg.content)
      topics.forEach(topic => {
        topicCounts[topic] = (topicCounts[topic] || 0) + 1
      })
    })

    const topTopics = Object.entries(topicCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([topic, count]) => ({ topic, count }))

    const progressData = generateProgressData(userMessages)

    return {
      topTopics,
      progressData,
      recommendationsCompleted: []
    }
  }

  return {
    conversations: conversations || [],
    activeConversationId,
    setActiveConversationId,
    voiceConversations: voiceConversations || [],
    aiUsage: aiUsage || { textQueriesUsed: 0, voiceConversationsUsed: 0, lastResetDate: new Date().toISOString() },
    roadmaps: roadmaps || [],
    textLimit,
    voiceLimit,
    textQueriesRemaining,
    voiceQueriesRemaining,
    userTier,
    createConversation,
    deleteConversation,
    addMessage,
    markMessageHelpful,
    createVoiceConversation,
    generateRoadmap,
    getAIInsights
  }
}

function extractTopics(content: string): string[] {
  const topics: string[] = []
  const lowerContent = content.toLowerCase()

  if (lowerContent.includes('college') || lowerContent.includes('university')) topics.push('College Selection')
  if (lowerContent.includes('exam') || lowerContent.includes('jee') || lowerContent.includes('neet')) topics.push('Exam Prep')
  if (lowerContent.includes('career') || lowerContent.includes('job')) topics.push('Career Planning')
  if (lowerContent.includes('switch') || lowerContent.includes('transition')) topics.push('Career Switch')
  if (lowerContent.includes('skill') || lowerContent.includes('learn')) topics.push('Skill Development')
  if (lowerContent.includes('salary') || lowerContent.includes('package')) topics.push('Compensation')

  return topics.length > 0 ? topics : ['General']
}

function generateProgressData(messages: ChatMessage[]): { date: string; queries: number }[] {
  const dateCounts: Record<string, number> = {}
  
  messages.forEach(msg => {
    const date = new Date(msg.timestamp).toISOString().split('T')[0]
    dateCounts[date] = (dateCounts[date] || 0) + 1
  })

  return Object.entries(dateCounts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, queries]) => ({ date, queries }))
}
