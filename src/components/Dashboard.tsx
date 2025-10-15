import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/lib/auth'
import { Star, Brain, Users, SignOut } from '@phosphor-icons/react'

export function Dashboard() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">2minreview</h1>
            <p className="text-sm text-muted-foreground">Welcome back, {user?.name || user?.email}</p>
          </div>
          <Button variant="outline" onClick={signOut}>
            <SignOut className="mr-2" size={20} />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Your Dashboard</h2>
          <p className="text-muted-foreground">
            Welcome to your personalized career transformation hub
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Star size={24} weight="duotone" className="text-primary" />
                </div>
                <div>
                  <CardTitle>Reviews</CardTitle>
                  <CardDescription>Browse & Write</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Explore authentic reviews from students, professionals, and entrepreneurs
              </p>
              <Button className="w-full mt-4">Explore Reviews</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-secondary/10">
                  <Brain size={24} weight="duotone" className="text-secondary" />
                </div>
                <div>
                  <CardTitle>AI Guidance</CardTitle>
                  <CardDescription>Personalized for You</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get AI-powered career recommendations tailored to your goals
              </p>
              <Button className="w-full mt-4">Get Guidance</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <Users size={24} weight="duotone" className="text-success" />
                </div>
                <div>
                  <CardTitle>Community</CardTitle>
                  <CardDescription>Connect & Grow</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Join discussions with like-minded individuals on their career journeys
              </p>
              <Button className="w-full mt-4">Join Community</Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>Manage your account settings and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Email:</span>
                <span className="text-sm font-medium">{user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">User Type:</span>
                <span className="text-sm font-medium capitalize">{user?.userType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Profile Status:</span>
                <span className="text-sm font-medium">
                  {user?.profileComplete ? '✓ Complete' : 'Incomplete'}
                </span>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">
              Edit Profile
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
