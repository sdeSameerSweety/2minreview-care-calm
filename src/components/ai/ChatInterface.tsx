import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Brain, PaperPlaneRight, Copy, ThumbsUp, ThumbsDown, Sparkle } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useAIAssistant } from '@/lib/ai-assistant'
import { ChatMessage as ChatMessageType } from '@/lib/ai-assistant'
import { marked } from 'marked'

interface ChatInterfaceProps {
  conversationId: string | null
}

export function ChatInterface({ conversationId }: ChatInterfaceProps) {
  const {
    conversations,
    addMessage,
    markMessageHelpful,
    textQueriesRemaining,
    userTier
  } = useAIAssistant()

  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const currentConversation = conversations.find(c => c.id === conversationId)
  const messages = currentConversation?.messages || []

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userInput = input
    setInput('')
    setIsLoading(true)

    try {
      await addMessage(userInput, conversationId || undefined)
      textareaRef.current?.focus()
    } catch (error) {
      if (error instanceof Error && error.message === 'TEXT_LIMIT_REACHED') {
        toast.error('You have reached your query limit for this month')
      } else {
        toast.error('Failed to get AI response. Please try again.')
      }
      setInput(userInput)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      handleSend()
    }
  }

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content)
    toast.success('Copied to clipboard')
  }

  const examplePrompts = [
    'Should I choose CS or IT?',
    'VIT vs Manipal - which is better?',
    'How to transition from Testing to ML?'
  ]

  return (
    <div className="flex flex-col h-full">
      <ScrollArea ref={scrollRef} className="flex-1 px-4 py-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 max-w-2xl mx-auto">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Sparkle size={40} weight="duotone" className="text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Hi! I'm your AI career coach 🚀</h3>
              <p className="text-muted-foreground">
                Ask me anything about colleges, exams, career paths, or skill development!
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {examplePrompts.map((prompt, i) => (
                <Button
                  key={i}
                  variant="outline"
                  size="sm"
                  className="text-sm"
                  onClick={() => setInput(prompt)}
                >
                  {prompt}
                </Button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6 max-w-4xl mx-auto">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              onCopy={copyToClipboard}
              onFeedback={(helpful) => markMessageHelpful(message.id, helpful)}
            />
          ))}

          {isLoading && (
            <div className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Brain size={20} weight="duotone" className="text-primary animate-pulse" />
              </div>
              <div className="flex-1">
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="border-t bg-background p-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {userTier === 'free' ? (
                <>You have <strong className="text-foreground">{textQueriesRemaining}/50</strong> free queries left</>
              ) : (
                <span className="text-primary font-semibold">Unlimited queries</span>
              )}
            </span>
            <span className="text-xs">Ctrl+Enter to send</span>
          </div>
          <div className="flex gap-2">
            <Textarea
              ref={textareaRef}
              placeholder="Ask your career question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={3}
              className="resize-none"
              disabled={isLoading}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              size="icon"
              className="h-auto w-12 flex-shrink-0"
            >
              <PaperPlaneRight size={20} weight="fill" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatMessage({
  message,
  onCopy,
  onFeedback
}: {
  message: ChatMessageType
  onCopy: (content: string) => void
  onFeedback: (helpful: boolean) => void
}) {
  const isUser = message.role === 'user'

  const renderContent = () => {
    if (isUser) {
      return <p className="whitespace-pre-wrap break-words">{message.content}</p>
    }

    try {
      const html = marked.parse(message.content, { async: false }) as string
      return (
        <div
          className="prose prose-sm max-w-none dark:prose-invert prose-p:leading-relaxed prose-pre:p-0"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )
    } catch {
      return <p className="whitespace-pre-wrap break-words">{message.content}</p>
    }
  }

  return (
    <div
      className={`flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
        isUser ? 'flex-row-reverse' : ''
      }`}
    >
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Brain size={20} weight="duotone" className="text-primary" />
        </div>
      )}
      
      <div className={`flex-1 ${isUser ? 'flex justify-end' : ''}`}>
        <Card className={`${isUser ? 'bg-primary text-primary-foreground max-w-[85%]' : 'bg-muted/50'}`}>
          <CardContent className="p-4">
            {renderContent()}
            
            {!isUser && (
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 gap-1"
                  onClick={() => onCopy(message.content)}
                >
                  <Copy size={14} />
                  <span className="text-xs">Copy</span>
                </Button>
                <div className="flex gap-1 ml-auto">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`h-7 w-7 p-0 ${message.helpful === true ? 'bg-success/10 text-success' : ''}`}
                    onClick={() => onFeedback(true)}
                  >
                    <ThumbsUp size={14} weight={message.helpful === true ? 'fill' : 'regular'} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`h-7 w-7 p-0 ${message.helpful === false ? 'bg-destructive/10 text-destructive' : ''}`}
                    onClick={() => onFeedback(false)}
                  >
                    <ThumbsDown size={14} weight={message.helpful === false ? 'fill' : 'regular'} />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
