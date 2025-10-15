import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Brain, Sparkle, ArrowRight } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export function AIAssistant() {
  const [aiQueriesUsed, setAIQueriesUsed] = useKV<number>('ai_queries_used', 3)
  const [userTier] = useKV<'free' | 'premium'>('user_tier', 'free')
  const [chatHistory, setChatHistory] = useKV<ChatMessage[]>('ai_chat_history', [])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const aiQueryLimit = userTier === 'free' ? 50 : 500
  const aiProgress = ((aiQueriesUsed || 0) / aiQueryLimit) * 100

  const handleAsk = async () => {
    if (!input.trim()) return
    
    if ((aiQueriesUsed || 0) >= aiQueryLimit) {
      toast.error('You have reached your AI query limit. Please upgrade to premium.')
      return
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    }

    setChatHistory((current) => [...(current || []), userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const promptText = `You are a career guidance AI assistant for 2minreview, India's trusted career transformation platform. Answer this question from a student/professional seeking career guidance: ${input}`
      const response = await window.spark.llm(promptText, 'gpt-4o-mini')

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: Date.now()
      }

      setChatHistory((current) => [...(current || []), assistantMessage])
      setAIQueriesUsed((current) => (current || 0) + 1)
    } catch (error) {
      toast.error('Failed to get AI response. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const suggestedQuestions = [
    'What are the best engineering colleges in India?',
    'How do I prepare for IIT JEE?',
    'Career options after B.Tech in Computer Science?',
    'How to switch from non-tech to tech career?',
  ]

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">AI Career Assistant</h1>
        <p className="text-muted-foreground">
          Get personalized career guidance powered by AI
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>AI Queries Used</CardTitle>
              <CardDescription>
                {aiQueriesUsed || 0} of {aiQueryLimit} queries used
              </CardDescription>
            </div>
            {userTier === 'free' && (
              <Button size="sm" variant="secondary">
                Upgrade for Unlimited
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={aiProgress} className="h-2" />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card className="min-h-[500px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain size={24} weight="duotone" className="text-primary" />
                Chat with AI
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 space-y-4 mb-4 overflow-y-auto max-h-96">
                {(!chatHistory || chatHistory.length === 0) && (
                  <div className="flex items-center justify-center h-full text-center">
                    <div className="space-y-3">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                        <Sparkle size={32} weight="duotone" className="text-primary" />
                      </div>
                      <h3 className="font-semibold text-lg">Ask me anything!</h3>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        I'm here to help with your career questions, college selection, exam prep, and more.
                      </p>
                    </div>
                  </div>
                )}

                {chatHistory?.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}
                  >
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Brain size={16} weight="duotone" className="text-primary" />
                      </div>
                    )}
                    <div
                      className={`rounded-lg p-3 max-w-[80%] ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Brain size={16} weight="duotone" className="text-primary animate-pulse" />
                    </div>
                    <div className="rounded-lg p-3 bg-muted">
                      <p className="text-sm text-muted-foreground">Thinking...</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Textarea
                  placeholder="Ask your career question..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleAsk()
                    }
                  }}
                  rows={3}
                />
                <Button
                  onClick={handleAsk}
                  disabled={!input.trim() || isLoading}
                  className="w-full gap-2"
                >
                  <span>Ask AI</span>
                  <ArrowRight size={16} />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Suggested Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestedQuestions.map((question, i) => (
                <Button
                  key={i}
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-3 px-4"
                  onClick={() => setInput(question)}
                >
                  <span className="text-sm">{question}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Topics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {['College Selection', 'Exam Preparation', 'Career Switch'].map((topic, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>{topic}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
