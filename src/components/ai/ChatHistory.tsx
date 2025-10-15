import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Plus,
  MagnifyingGlass,
  Chat,
  Trash
} from '@phosphor-icons/react'
import { useAIAssistant } from '@/lib/ai-assistant'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { formatDistanceToNow } from 'date-fns'

export function ChatHistory() {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
    createConversation,
    deleteConversation
  } = useAIAssistant()

  const [searchQuery, setSearchQuery] = useState('')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [conversationToDelete, setConversationToDelete] = useState<string | null>(null)

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const groupedConversations = groupByDate(filteredConversations)

  const handleDelete = (conversationId: string) => {
    setConversationToDelete(conversationId)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (conversationToDelete) {
      deleteConversation(conversationToDelete)
      setDeleteDialogOpen(false)
      setConversationToDelete(null)
    }
  }

  return (
    <div className="flex flex-col h-full bg-muted/30">
      <div className="p-4 space-y-3">
        <Button
          onClick={() => createConversation()}
          className="w-full gap-2"
        >
          <Plus size={18} weight="bold" />
          New Chat
        </Button>

        <div className="relative">
          <MagnifyingGlass
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search chats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <Separator />

      <ScrollArea className="flex-1">
        <div className="p-2">
          {Object.entries(groupedConversations).map(([group, convs]) => (
            <div key={group} className="mb-4">
              <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {group}
              </div>
              <div className="space-y-1">
                {convs.map((conv) => (
                  <div
                    key={conv.id}
                    className={`group relative rounded-lg transition-colors ${
                      activeConversationId === conv.id
                        ? 'bg-primary/10 text-primary'
                        : 'hover:bg-muted'
                    }`}
                  >
                    <button
                      onClick={() => setActiveConversationId(conv.id)}
                      className="w-full text-left p-3 pr-10"
                    >
                      <div className="flex items-start gap-2">
                        <Chat
                          size={16}
                          weight="duotone"
                          className="mt-0.5 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {conv.title || 'New Conversation'}
                          </p>
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {conv.messages.length} messages
                          </p>
                        </div>
                      </div>
                    </button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-2 h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(conv.id)
                      }}
                    >
                      <Trash size={14} className="text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredConversations.length === 0 && (
            <div className="text-center py-8 px-4">
              <Chat size={32} weight="duotone" className="mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                {searchQuery ? 'No chats found' : 'No conversations yet'}
              </p>
            </div>
          )}
        </div>
      </ScrollArea>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Conversation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this conversation? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function groupByDate(conversations: Array<{ updatedAt: number; id: string; title: string; messages: any[] }>) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
  const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

  const groups: Record<string, typeof conversations> = {
    'Today': [],
    'Yesterday': [],
    'Last 7 Days': [],
    'Older': []
  }

  conversations.forEach(conv => {
    const convDate = new Date(conv.updatedAt)
    
    if (convDate >= today) {
      groups['Today'].push(conv)
    } else if (convDate >= yesterday) {
      groups['Yesterday'].push(conv)
    } else if (convDate >= lastWeek) {
      groups['Last 7 Days'].push(conv)
    } else {
      groups['Older'].push(conv)
    }
  })

  return Object.fromEntries(
    Object.entries(groups).filter(([, convs]) => convs.length > 0)
  )
}
