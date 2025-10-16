import { useKV } from '@github/spark/hooks'
import { DashboardLayout } from './dashboard/DashboardLayout'
import { DashboardHome } from './dashboard/DashboardHome'
import { UserProfile } from './dashboard/UserProfile'
import { SettingsPage } from './dashboard/SettingsPage'
import { MyReviews } from './dashboard/MyReviews'
import { AIAssistant } from './dashboard/AIAssistant'
import { MyCircles } from './dashboard/MyCircles'
import { SavedContent } from './dashboard/SavedContent'
import { ReviewModeration } from './ReviewModeration'
import { TrainingContainer } from './training/TrainingContainer'
import { PricingContainer } from './pricing/PricingContainer'
import { MyInsights } from './analytics/MyInsights'
import { NotificationCenter } from './notifications/NotificationCenter'
import { AdminPanel } from './admin/AdminPanel'

type DashboardView = 'home' | 'reviews' | 'ai-assistant' | 'circles' | 'saved' | 'settings' | 'profile' | 'moderation' | 'training' | 'subscription' | 'analytics' | 'notifications' | 'admin'

export function Dashboard() {
  const [currentView] = useKV<DashboardView>('dashboard_view', 'home')

  const renderView = () => {
    switch (currentView) {
      case 'profile':
        return <UserProfile />
      case 'settings':
        return <SettingsPage />
      case 'reviews':
        return <MyReviews />
      case 'ai-assistant':
        return <AIAssistant />
      case 'circles':
        return <MyCircles />
      case 'saved':
        return <SavedContent />
      case 'moderation':
        return <ReviewModeration />
      case 'training':
        return <TrainingContainer />
      case 'subscription':
        return <PricingContainer initialView="manage" />
      case 'analytics':
        return <MyInsights />
      case 'notifications':
        return <NotificationCenter />
      case 'admin':
        return <AdminPanel />
      case 'home':
      default:
        return <DashboardHome />
    }
  }

  return (
    <DashboardLayout>
      {renderView()}
    </DashboardLayout>
  )
}
