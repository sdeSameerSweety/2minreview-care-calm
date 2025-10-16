import { useKV } from '@github/spark/hooks'

export interface Notification {
  id: string
  type: 'like' | 'comment' | 'mention' | 'circle' | 'update' | 'ai' | 'system'
  title: string
  message: string
  timestamp: string
  read: boolean
  avatarUrl?: string
  actionUrl?: string
  icon?: string
}

export interface NotificationPreferences {
  reviewLikes: boolean
  reviewComments: boolean
  circleActivity: boolean
  mentions: boolean
  aiInsights: boolean
  platformUpdates: boolean
  marketing: boolean
  frequency: 'realtime' | 'daily' | 'weekly'
  channels: {
    inApp: boolean
    email: boolean
    push: boolean
  }
}

export function useNotifications() {
  const [notifications, setNotifications] = useKV<Notification[]>('user_notifications', [])
  const [preferences, setPreferences] = useKV<NotificationPreferences>('notification_preferences', {
    reviewLikes: true,
    reviewComments: true,
    circleActivity: true,
    mentions: true,
    aiInsights: true,
    platformUpdates: true,
    marketing: false,
    frequency: 'realtime',
    channels: {
      inApp: true,
      email: true,
      push: false
    }
  })

  const unreadCount = (notifications || []).filter(n => !n.read).length

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      read: false
    }
    setNotifications((current) => [newNotification, ...(current || [])])
  }

  const markAsRead = (id: string) => {
    setNotifications((current) =>
      (current || []).map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications((current) =>
      (current || []).map(n => ({ ...n, read: true }))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications((current) =>
      (current || []).filter(n => n.id !== id)
    )
  }

  const getFilteredNotifications = (filter: 'all' | 'mentions' | 'circles' | 'updates') => {
    if (filter === 'all') return notifications || []
    
    const typeMap: Record<string, string[]> = {
      mentions: ['mention'],
      circles: ['circle'],
      updates: ['update', 'system']
    }
    
    return (notifications || []).filter(n => typeMap[filter]?.includes(n.type))
  }

  return {
    notifications,
    unreadCount,
    preferences,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getFilteredNotifications,
    setPreferences
  }
}

export function generateMockNotifications(): Notification[] {
  return [
    {
      id: '1',
      type: 'like',
      title: 'Rahul Kumar liked your review',
      message: 'Rahul Kumar liked your review of VIT Vellore',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      read: false,
      avatarUrl: '',
    },
    {
      id: '2',
      type: 'comment',
      title: 'New comment on your review',
      message: 'Priya Sharma commented: "Great insights! How was the placement process?"',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      read: false,
      avatarUrl: '',
    },
    {
      id: '3',
      type: 'mention',
      title: 'You were mentioned',
      message: 'Amit Singh mentioned you in a post: "@username Thanks for the helpful advice!"',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      read: true,
      avatarUrl: '',
    },
    {
      id: '4',
      type: 'circle',
      title: 'New post in ML Engineers',
      message: 'Sneha Reddy posted: "Best resources for learning PyTorch?"',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      read: true,
      avatarUrl: '',
    },
    {
      id: '5',
      type: 'ai',
      title: 'AI Insight Ready',
      message: 'We found new opportunities that match your career goals',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      read: true,
    },
    {
      id: '6',
      type: 'update',
      title: 'New Premium Features',
      message: 'Check out our new AI roadmap generator and career tools!',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      read: true,
    },
  ]
}
