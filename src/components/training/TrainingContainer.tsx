import { useState } from 'react'
import { TrainingHome } from './TrainingHome'
import { ApplicationFlow } from './ApplicationFlow'
import { StudentDashboard } from './StudentDashboard'
import { AdminDashboard } from './AdminDashboard'
import { CSRPartnerPortal } from './CSRPartnerPortal'

type TrainingView = 'home' | 'apply' | 'student' | 'admin' | 'csr'

export function TrainingContainer() {
  const [view, setView] = useState<TrainingView>('home')

  if (view === 'apply') {
    return (
      <ApplicationFlow
        onComplete={() => setView('student')}
        onBack={() => setView('home')}
      />
    )
  }

  if (view === 'student') {
    return <StudentDashboard onBack={() => setView('home')} />
  }

  if (view === 'admin') {
    return <AdminDashboard onBack={() => setView('home')} />
  }

  if (view === 'csr') {
    return <CSRPartnerPortal onBack={() => setView('home')} />
  }

  return <TrainingHome onApplyClick={() => setView('apply')} />
}
