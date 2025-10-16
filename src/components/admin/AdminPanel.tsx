import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  TrendUp, 
  CurrencyDollar, 
  Warning,
  ShieldCheck,
  Flag,
  Ticket,
  ChartLine,
  MagnifyingGlass,
  Eye,
  Pencil,
  Trash,
  CheckCircle,
  XCircle
} from '@phosphor-icons/react'

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground">Platform management and analytics</p>
        </div>
        <Badge variant="destructive" className="h-6">
          Admin Access
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="moderation">Moderation</TabsTrigger>
          <TabsTrigger value="circles">Circles</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="csr">CSR Partners</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          <AdminOverview />
        </TabsContent>

        <TabsContent value="users" className="space-y-6 mt-6">
          <UserManagement />
        </TabsContent>

        <TabsContent value="moderation" className="space-y-6 mt-6">
          <ContentModeration />
        </TabsContent>

        <TabsContent value="circles" className="space-y-6 mt-6">
          <CircleManagement />
        </TabsContent>

        <TabsContent value="training" className="space-y-6 mt-6">
          <TrainingManagement />
        </TabsContent>

        <TabsContent value="csr" className="space-y-6 mt-6">
          <CSRPartnerManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function AdminOverview() {
  const metrics = [
    { title: 'Total Users', value: '12,458', change: '+12%', trend: 'up', icon: Users },
    { title: 'Active Users (DAU)', value: '3,247', change: '+8%', trend: 'up', icon: TrendUp },
    { title: 'MRR', value: '₹2.4L', change: '+15%', trend: 'up', icon: CurrencyDollar },
    { title: 'Churn Rate', value: '2.3%', change: '-0.5%', trend: 'down', icon: Warning },
  ]

  const quickActions = [
    { label: 'Pending Reviews', count: 15, icon: ShieldCheck, color: 'text-primary' },
    { label: 'Flagged Content', count: 8, icon: Flag, color: 'text-destructive' },
    { label: 'Support Tickets', count: 23, icon: Ticket, color: 'text-secondary' },
  ]

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          const isPositive = metric.trend === 'up'
          
          return (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                <Icon size={20} className="text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className={`text-xs mt-1 ${isPositive ? 'text-success' : 'text-destructive'}`}>
                  {metric.change} from last month
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon
              
              return (
                <Button
                  key={action.label}
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-muted"
                >
                  <div className="flex items-center gap-2">
                    <Icon size={24} className={action.color} />
                    <Badge variant="secondary">{action.count}</Badge>
                  </div>
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ChartLine size={20} />
              User Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['Week 4', 'Week 3', 'Week 2', 'Week 1'].map((week, index) => (
                <div key={week} className="flex items-center gap-3">
                  <span className="text-sm w-16 text-muted-foreground">{week}</span>
                  <div className="flex-1 h-8 bg-muted rounded overflow-hidden">
                    <div 
                      className="h-full bg-primary"
                      style={{ width: `${[85, 70, 60, 45][index]}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium w-16">+{[425, 380, 310, 245][index]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { user: 'Rahul Kumar', action: 'created a review', time: '2 min ago' },
                { user: 'Priya Sharma', action: 'joined a circle', time: '15 min ago' },
                { user: 'Amit Singh', action: 'upgraded to premium', time: '1 hour ago' },
                { user: 'Sneha Reddy', action: 'submitted a review', time: '2 hours ago' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-success" />
                  <span className="font-medium">{activity.user}</span>
                  <span className="text-muted-foreground">{activity.action}</span>
                  <span className="text-xs text-muted-foreground ml-auto">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}

function UserManagement() {
  const [searchQuery, setSearchQuery] = useState('')

  const users = [
    { id: 'U001', name: 'Rahul Kumar', email: 'rahul@example.com', signupDate: '2024-01-15', plan: 'Premium', status: 'Active' },
    { id: 'U002', name: 'Priya Sharma', email: 'priya@example.com', signupDate: '2024-02-20', plan: 'Free', status: 'Active' },
    { id: 'U003', name: 'Amit Singh', email: 'amit@example.com', signupDate: '2024-03-10', plan: 'Premium', status: 'Active' },
    { id: 'U004', name: 'Sneha Reddy', email: 'sneha@example.com', signupDate: '2024-01-25', plan: 'Free', status: 'Suspended' },
  ]

  return (
    <>
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <MagnifyingGlass size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users by name, email, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-medium">ID</th>
                  <th className="text-left p-4 font-medium">Name</th>
                  <th className="text-left p-4 font-medium">Email</th>
                  <th className="text-left p-4 font-medium">Signup Date</th>
                  <th className="text-left p-4 font-medium">Plan</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-muted/30">
                    <td className="p-4 text-sm font-mono">{user.id}</td>
                    <td className="p-4 text-sm font-medium">{user.name}</td>
                    <td className="p-4 text-sm text-muted-foreground">{user.email}</td>
                    <td className="p-4 text-sm">{user.signupDate}</td>
                    <td className="p-4">
                      <Badge variant={user.plan === 'Premium' ? 'default' : 'secondary'}>
                        {user.plan}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye size={16} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Pencil size={16} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  )
}

function ContentModeration() {
  const pendingReviews = [
    { id: 'R001', college: 'VIT Vellore', reviewer: 'Rahul Kumar', aiScore: 15, date: '2024-03-15' },
    { id: 'R002', college: 'Manipal Institute', reviewer: 'Priya Sharma', aiScore: 78, date: '2024-03-14' },
    { id: 'R003', college: 'BITS Pilani', reviewer: 'Amit Singh', aiScore: 25, date: '2024-03-13' },
  ]

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Pending Reviews Queue</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {pendingReviews.map((review) => (
            <div key={review.id} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold">{review.college}</h4>
                  <p className="text-sm text-muted-foreground">By {review.reviewer}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={review.aiScore > 50 ? 'destructive' : 'default'}>
                    AI Score: {review.aiScore}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{review.date}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button size="sm" className="flex-1">
                  <CheckCircle size={16} className="mr-2" />
                  Approve
                </Button>
                <Button size="sm" variant="destructive" className="flex-1">
                  <XCircle size={16} className="mr-2" />
                  Reject
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Flagged Content</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            User-reported content will appear here for review.
          </p>
        </CardContent>
      </Card>
    </>
  )
}

function CircleManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Circle Management</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          List of all circles with monitoring and moderation tools.
        </p>
      </CardContent>
    </Card>
  )
}

function TrainingManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Training Program Management</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Manage batches, applications, and student rosters.
        </p>
      </CardContent>
    </Card>
  )
}

function CSRPartnerManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CSR Partner Management</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Manage CSR partnerships and generate impact reports.
        </p>
      </CardContent>
    </Card>
  )
}
