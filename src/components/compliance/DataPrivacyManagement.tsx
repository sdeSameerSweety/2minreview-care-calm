import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import { Download, Trash, Warning, CheckCircle, Clock } from '@phosphor-icons/react'
import { useCompliance, DATA_DELETION_GRACE_PERIOD_DAYS } from '@/lib/compliance'
import { useAuth } from '@/lib/auth'
import { toast } from 'sonner'
import { formatDistanceToNow, format } from 'date-fns'

export function DataPrivacyManagement() {
  const { user } = useAuth()
  const {
    dataExportRequests,
    deletionRequest,
    requestDataExport,
    requestAccountDeletion,
    cancelAccountDeletion,
  } = useCompliance()
  
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [deleteReason, setDeleteReason] = useState('')
  const [deleteReasonDetails, setDeleteReasonDetails] = useState('')
  const [deleteConfirmPassword, setDeleteConfirmPassword] = useState('')
  const [deleteUnderstanding, setDeleteUnderstanding] = useState(false)
  
  const latestExportRequest = dataExportRequests[dataExportRequests.length - 1]
  
  const handleRequestExport = async () => {
    if (!user) return
    
    await requestDataExport(user.id)
    toast.success('Data export requested. You will be notified when ready.')
  }
  
  const handleDownloadExport = (downloadUrl: string) => {
    window.open(downloadUrl, '_blank')
    toast.success('Download started')
  }
  
  const handleRequestDeletion = async () => {
    if (!user) return
    if (!deleteReason || !deleteConfirmPassword || !deleteUnderstanding) {
      toast.error('Please complete all fields')
      return
    }
    
    await requestAccountDeletion(user.id, deleteReason, deleteReasonDetails, deleteConfirmPassword)
    setShowDeleteDialog(false)
    toast.success('Account deletion scheduled')
  }
  
  const handleCancelDeletion = () => {
    cancelAccountDeletion()
    toast.success('Account deletion cancelled')
  }
  
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Download size={20} weight="fill" className="text-primary" />
                <h3 className="font-semibold">Download Your Data</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Export all your personal data in a machine-readable format (JSON)
              </p>
            </div>
            
            <Button
              onClick={handleRequestExport}
              disabled={latestExportRequest?.status === 'pending' || latestExportRequest?.status === 'processing'}
            >
              {latestExportRequest?.status === 'pending' || latestExportRequest?.status === 'processing'
                ? 'Processing...'
                : 'Request Export'}
            </Button>
          </div>
          
          {latestExportRequest && (
            <div className="mt-4 p-4 bg-muted/50 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {latestExportRequest.status === 'pending' && (
                    <>
                      <Clock size={16} className="text-muted-foreground" />
                      <span className="text-sm font-medium">Preparing your data...</span>
                    </>
                  )}
                  {latestExportRequest.status === 'processing' && (
                    <>
                      <Clock size={16} className="text-primary" />
                      <span className="text-sm font-medium">Processing...</span>
                    </>
                  )}
                  {latestExportRequest.status === 'completed' && (
                    <>
                      <CheckCircle size={16} weight="fill" className="text-success" />
                      <span className="text-sm font-medium">Ready for download</span>
                    </>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  Requested {formatDistanceToNow(new Date(latestExportRequest.requestedAt), { addSuffix: true })}
                </span>
              </div>
              
              {latestExportRequest.status === 'processing' && (
                <Progress value={60} className="h-2" />
              )}
              
              {latestExportRequest.status === 'completed' && latestExportRequest.downloadUrl && (
                <div className="space-y-2">
                  <Button
                    size="sm"
                    onClick={() => handleDownloadExport(latestExportRequest.downloadUrl!)}
                    className="w-full sm:w-auto"
                  >
                    <Download size={16} className="mr-2" />
                    Download Data (ZIP)
                  </Button>
                  {latestExportRequest.expiresAt && (
                    <p className="text-xs text-muted-foreground">
                      Download link expires on {format(new Date(latestExportRequest.expiresAt), 'PPP')}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
          
          <Alert className="mt-4">
            <AlertDescription className="text-xs">
              Your data package includes: profile information, reviews, posts, AI queries, subscriptions, preferences, and activity logs.
              Download links are valid for 7 days.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
      
      <Card className="border-destructive/50">
        <CardContent className="p-6">
          {deletionRequest && deletionRequest.status === 'pending' ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Warning size={24} className="text-destructive shrink-0 mt-0.5" />
                <div className="space-y-2 flex-1">
                  <h3 className="font-semibold text-destructive">Account Deletion Scheduled</h3>
                  <p className="text-sm text-muted-foreground">
                    Your account will be permanently deleted on{' '}
                    <strong>{format(new Date(deletionRequest.scheduledDeletionDate), 'PPP')}</strong>.
                    You have until then to cancel this request.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatDistanceToNow(new Date(deletionRequest.scheduledDeletionDate))} remaining
                  </p>
                </div>
              </div>
              
              <Button variant="outline" onClick={handleCancelDeletion}>
                Cancel Deletion
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Trash size={20} weight="fill" className="text-destructive" />
                    <h3 className="font-semibold">Delete Your Account</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all associated data
                  </p>
                </div>
                
                <Button variant="destructive" onClick={() => setShowDeleteDialog(true)}>
                  Delete Account
                </Button>
              </div>
              
              <Alert>
                <Warning size={16} />
                <AlertDescription className="text-xs">
                  Account deletion is permanent and cannot be undone. You have a {DATA_DELETION_GRACE_PERIOD_DAYS}-day grace period to cancel.
                </AlertDescription>
              </Alert>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <Warning size={24} />
              Delete Your Account
            </DialogTitle>
            <DialogDescription>
              This action will permanently delete your account and all associated data after a {DATA_DELETION_GRACE_PERIOD_DAYS}-day grace period.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="delete-reason">Reason for leaving *</Label>
              <Select value={deleteReason} onValueChange={setDeleteReason}>
                <SelectTrigger id="delete-reason">
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="not-useful">Not useful anymore</SelectItem>
                  <SelectItem value="privacy-concerns">Privacy concerns</SelectItem>
                  <SelectItem value="too-many-emails">Too many emails</SelectItem>
                  <SelectItem value="found-alternative">Found alternative</SelectItem>
                  <SelectItem value="technical-issues">Technical issues</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="delete-details">Additional details (optional)</Label>
              <Textarea
                id="delete-details"
                placeholder="Help us improve by sharing more details..."
                value={deleteReasonDetails}
                onChange={(e) => setDeleteReasonDetails(e.target.value)}
                rows={3}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="delete-password">Confirm your password *</Label>
              <Input
                id="delete-password"
                type="password"
                placeholder="Enter your password"
                value={deleteConfirmPassword}
                onChange={(e) => setDeleteConfirmPassword(e.target.value)}
              />
            </div>
            
            <div className="flex items-start gap-2 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <Checkbox
                id="delete-understanding"
                checked={deleteUnderstanding}
                onCheckedChange={(checked) => setDeleteUnderstanding(checked as boolean)}
              />
              <label htmlFor="delete-understanding" className="text-sm leading-tight">
                I understand this action is irreversible and all my data will be permanently deleted after {DATA_DELETION_GRACE_PERIOD_DAYS} days
              </label>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleRequestDeletion}
              disabled={!deleteReason || !deleteConfirmPassword || !deleteUnderstanding}
            >
              <Trash size={16} className="mr-2" />
              Delete Account
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
