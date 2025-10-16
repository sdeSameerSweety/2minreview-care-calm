import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { ShieldCheck, QrCode, Copy, CheckCircle, Key, Warning } from '@phosphor-icons/react'
import { useSecurity } from '@/lib/security'
import { useAuth } from '@/lib/auth'
import { toast } from 'sonner'

export function TwoFactorAuth() {
  const { user } = useAuth()
  const { twoFactorSetup, enable2FA, disable2FA, verify2FA } = useSecurity()
  const [showSetupDialog, setShowSetupDialog] = useState(false)
  const [showDisableDialog, setShowDisableDialog] = useState(false)
  const [setupStep, setSetupStep] = useState<'qr' | 'verify' | 'backup'>('qr')
  const [verificationCode, setVerificationCode] = useState('')
  const [setupData, setSetupData] = useState<{ secret: string; qrCode: string; backupCodes: string[] } | null>(null)
  
  const handleEnable2FA = async () => {
    if (!user) return
    
    const data = await enable2FA(user.id, user.email)
    setSetupData(data)
    setSetupStep('qr')
    setShowSetupDialog(true)
  }
  
  const handleVerifyCode = () => {
    const isValid = verify2FA(verificationCode)
    
    if (isValid) {
      setSetupStep('backup')
      toast.success('2FA enabled successfully!')
    } else {
      toast.error('Invalid verification code. Please try again.')
    }
  }
  
  const handleCopyBackupCodes = () => {
    if (setupData) {
      navigator.clipboard.writeText(setupData.backupCodes.join('\n'))
      toast.success('Backup codes copied to clipboard')
    }
  }
  
  const handleDisable2FA = () => {
    disable2FA()
    setShowDisableDialog(false)
    toast.success('2FA disabled')
  }
  
  const handleComplete = () => {
    setShowSetupDialog(false)
    setSetupStep('qr')
    setVerificationCode('')
    setSetupData(null)
  }
  
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <ShieldCheck size={20} weight="fill" className="text-primary" />
              <h3 className="font-semibold">Two-Factor Authentication</h3>
              {twoFactorSetup.enabled && (
                <Badge variant="default" className="bg-success">
                  <CheckCircle size={12} weight="fill" className="mr-1" />
                  Enabled
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Add an extra layer of security to your account with 2FA
            </p>
            {twoFactorSetup.enabled && twoFactorSetup.verifiedAt && (
              <p className="text-xs text-muted-foreground">
                Enabled on {new Date(twoFactorSetup.verifiedAt).toLocaleDateString()}
              </p>
            )}
          </div>
          
          {twoFactorSetup.enabled ? (
            <Button variant="destructive" onClick={() => setShowDisableDialog(true)}>
              Disable
            </Button>
          ) : (
            <Button onClick={handleEnable2FA}>
              Enable 2FA
            </Button>
          )}
        </div>
        
        {twoFactorSetup.enabled && (
          <Alert className="mt-4">
            <Key size={16} />
            <AlertDescription>
              You have {twoFactorSetup.backupCodes?.length || 0} backup codes remaining
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      
      <Dialog open={showSetupDialog} onOpenChange={setShowSetupDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {setupStep === 'qr' && 'Scan QR Code'}
              {setupStep === 'verify' && 'Verify Code'}
              {setupStep === 'backup' && 'Save Backup Codes'}
            </DialogTitle>
            <DialogDescription>
              {setupStep === 'qr' && 'Use Google Authenticator or Authy to scan this code'}
              {setupStep === 'verify' && 'Enter the 6-digit code from your authenticator app'}
              {setupStep === 'backup' && 'Save these codes in a safe place'}
            </DialogDescription>
          </DialogHeader>
          
          {setupStep === 'qr' && setupData && (
            <div className="space-y-4">
              <div className="flex justify-center p-6 bg-muted rounded-lg">
                <div className="w-48 h-48 bg-white rounded-lg flex items-center justify-center">
                  <QrCode size={180} weight="regular" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Or enter this code manually:</Label>
                <div className="flex items-center gap-2">
                  <code className="flex-1 p-2 bg-muted rounded text-xs font-mono break-all">
                    {setupData.secret}
                  </code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      navigator.clipboard.writeText(setupData.secret)
                      toast.success('Secret copied')
                    }}
                  >
                    <Copy size={16} />
                  </Button>
                </div>
              </div>
              
              <Button onClick={() => setSetupStep('verify')} className="w-full">
                Continue
              </Button>
            </div>
          )}
          
          {setupStep === 'verify' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="verification-code">Verification Code</Label>
                <Input
                  id="verification-code"
                  placeholder="000000"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  maxLength={6}
                  className="text-center text-2xl tracking-widest"
                />
              </div>
              
              <Button
                onClick={handleVerifyCode}
                disabled={verificationCode.length !== 6}
                className="w-full"
              >
                Verify & Enable
              </Button>
            </div>
          )}
          
          {setupStep === 'backup' && setupData && (
            <div className="space-y-4">
              <Alert>
                <Warning size={16} />
                <AlertDescription>
                  Each backup code can only be used once. Store them securely.
                </AlertDescription>
              </Alert>
              
              <div className="p-4 bg-muted rounded-lg space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  {setupData.backupCodes.map((code, index) => (
                    <code key={index} className="text-xs font-mono p-2 bg-background rounded">
                      {code}
                    </code>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleCopyBackupCodes} className="flex-1">
                  <Copy size={16} className="mr-2" />
                  Copy Codes
                </Button>
                <Button onClick={handleComplete} className="flex-1">
                  Done
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      <Dialog open={showDisableDialog} onOpenChange={setShowDisableDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Disable Two-Factor Authentication?</DialogTitle>
            <DialogDescription>
              Your account will be less secure without 2FA. Are you sure you want to disable it?
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowDisableDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDisable2FA}>
              Disable 2FA
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
