import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  TrendUp,
  CurrencyDollar,
  Users,
  Receipt,
  MagnifyingGlass,
  Tag,
  Plus
} from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import type { Coupon } from '@/lib/subscription'

export function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [createCouponOpen, setCreateCouponOpen] = useState(false)
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discountPercent: 10,
    expiryDate: '',
    usageLimit: 100
  })

  const revenueData = {
    mrr: 234500,
    arr: 2814000,
    churnRate: 3.2,
    ltvcac: 4.5,
    dailyRevenue: 8200,
    activeSubscriptions: 847
  }

  const coupons: Coupon[] = [
    {
      code: 'LAUNCH50',
      discountPercent: 50,
      expiryDate: '2024-12-31',
      usageLimit: 100,
      usageCount: 78,
      active: true
    },
    {
      code: 'STUDENT20',
      discountPercent: 20,
      expiryDate: '2025-06-30',
      usageLimit: 500,
      usageCount: 234,
      active: true
    }
  ]

  const recentSubscriptions = [
    { id: 'SUB-847', user: 'Rahul Sharma', plan: 'Student Premium', amount: 4717, date: '2024-01-15' },
    { id: 'SUB-846', user: 'Priya Patel', plan: 'Professional', amount: 9438, date: '2024-01-15' },
    { id: 'SUB-845', user: 'Amit Kumar', plan: 'Enterprise', amount: 29498, date: '2024-01-14' }
  ]

  const handleCreateCoupon = () => {
    if (!newCoupon.code || !newCoupon.expiryDate) {
      toast.error('Please fill in all required fields')
      return
    }

    toast.success(`Coupon "${newCoupon.code}" created successfully`)
    setCreateCouponOpen(false)
    setNewCoupon({
      code: '',
      discountPercent: 10,
      expiryDate: '',
      usageLimit: 100
    })
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Subscription & revenue management</p>
      </div>

      <Tabs defaultValue="analytics" className="space-y-6">
        <TabsList>
          <TabsTrigger value="analytics">Revenue Analytics</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="coupons">Coupons</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">MRR</span>
                  <CurrencyDollar className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold">₹{revenueData.mrr.toLocaleString()}</p>
                <p className="text-sm text-success mt-1">↑ 12.5% from last month</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">ARR</span>
                  <TrendUp className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold">₹{(revenueData.arr / 1000000).toFixed(2)}M</p>
                <p className="text-sm text-success mt-1">↑ 18.3% YoY</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Active Subscriptions</span>
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold">{revenueData.activeSubscriptions}</p>
                <p className="text-sm text-success mt-1">↑ 45 this month</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Churn Rate</span>
                  <TrendUp className="w-5 h-5 text-destructive" />
                </div>
                <p className="text-3xl font-bold">{revenueData.churnRate}%</p>
                <p className="text-sm text-muted-foreground mt-1">Target: &lt;5%</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">LTV:CAC</span>
                  <Receipt className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold">{revenueData.ltvcac}:1</p>
                <p className="text-sm text-success mt-1">Healthy ratio</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Daily Revenue</span>
                  <CurrencyDollar className="w-5 h-5 text-primary" />
                </div>
                <p className="text-3xl font-bold">₹{revenueData.dailyRevenue.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground mt-1">Avg. per day</p>
              </Card>
            </motion.div>
          </div>
        </TabsContent>

        <TabsContent value="subscriptions" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Recent Subscriptions</h2>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <MagnifyingGlass className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 font-semibold">Subscription ID</th>
                    <th className="text-left py-3 px-2 font-semibold">User</th>
                    <th className="text-left py-3 px-2 font-semibold">Plan</th>
                    <th className="text-left py-3 px-2 font-semibold">Amount</th>
                    <th className="text-left py-3 px-2 font-semibold">Date</th>
                    <th className="text-left py-3 px-2 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSubscriptions.map((sub) => (
                    <tr key={sub.id} className="border-b last:border-0">
                      <td className="py-3 px-2 font-mono text-sm">{sub.id}</td>
                      <td className="py-3 px-2">{sub.user}</td>
                      <td className="py-3 px-2">
                        <Badge variant="secondary">{sub.plan}</Badge>
                      </td>
                      <td className="py-3 px-2 font-medium">₹{sub.amount}</td>
                      <td className="py-3 px-2 text-sm text-muted-foreground">
                        {new Date(sub.date).toLocaleDateString('en-IN')}
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">View</Button>
                          <Button variant="ghost" size="sm">Refund</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="coupons" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Coupon Codes</h2>
              <Button onClick={() => setCreateCouponOpen(true)} className="gap-2">
                <Plus className="w-4 h-4" />
                Create Coupon
              </Button>
            </div>

            <div className="space-y-4">
              {coupons.map((coupon) => (
                <Card key={coupon.code} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                        <Tag className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono font-bold text-lg">{coupon.code}</span>
                          <Badge variant={coupon.active ? 'secondary' : 'outline'}>
                            {coupon.active ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {coupon.discountPercent}% off • Used {coupon.usageCount}/{coupon.usageLimit} • 
                          Expires {new Date(coupon.expiryDate).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm">Deactivate</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={createCouponOpen} onOpenChange={setCreateCouponOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Coupon Code</DialogTitle>
            <DialogDescription>
              Create a new discount coupon for users
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="coupon-code">Coupon Code</Label>
              <Input
                id="coupon-code"
                placeholder="SUMMER2024"
                value={newCoupon.code}
                onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="discount">Discount Percentage</Label>
              <Select
                value={newCoupon.discountPercent.toString()}
                onValueChange={(value) => setNewCoupon({ ...newCoupon, discountPercent: parseInt(value) })}
              >
                <SelectTrigger id="discount" className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10%</SelectItem>
                  <SelectItem value="15">15%</SelectItem>
                  <SelectItem value="20">20%</SelectItem>
                  <SelectItem value="25">25%</SelectItem>
                  <SelectItem value="30">30%</SelectItem>
                  <SelectItem value="50">50%</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input
                id="expiry"
                type="date"
                value={newCoupon.expiryDate}
                onChange={(e) => setNewCoupon({ ...newCoupon, expiryDate: e.target.value })}
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="usage-limit">Usage Limit</Label>
              <Input
                id="usage-limit"
                type="number"
                value={newCoupon.usageLimit}
                onChange={(e) => setNewCoupon({ ...newCoupon, usageLimit: parseInt(e.target.value) })}
                className="mt-2"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateCouponOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateCoupon}>
              Create Coupon
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
