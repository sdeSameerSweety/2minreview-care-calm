import { motion } from 'framer-motion'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, XCircle } from '@phosphor-icons/react'
import { validatePassword } from '@/lib/security'
import { cn } from '@/lib/utils'

interface PasswordStrengthMeterProps {
  password: string
  showRequirements?: boolean
}

export function PasswordStrengthMeter({ password, showRequirements = true }: PasswordStrengthMeterProps) {
  const validation = validatePassword(password)
  
  if (!password) return null
  
  const strengthColors = {
    weak: 'text-destructive',
    medium: 'text-secondary',
    strong: 'text-success',
  }
  
  const progressColors = {
    weak: '[&>div]:bg-destructive',
    medium: '[&>div]:bg-secondary',
    strong: '[&>div]:bg-success',
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Password strength: {' '}
          <span className={cn('font-medium capitalize', strengthColors[validation.strength])}>
            {validation.strength}
          </span>
        </p>
        <span className="text-xs text-muted-foreground">
          {validation.score}%
        </span>
      </div>
      
      <Progress
        value={validation.score}
        className={cn('h-2', progressColors[validation.strength])}
      />
      
      {showRequirements && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-1 pt-1"
        >
          <p className="text-xs font-medium text-muted-foreground">Requirements:</p>
          <div className="grid grid-cols-1 gap-1">
            {[
              { key: 'minLength', label: 'At least 8 characters' },
              { key: 'hasUppercase', label: 'One uppercase letter' },
              { key: 'hasLowercase', label: 'One lowercase letter' },
              { key: 'hasNumber', label: 'One number' },
              { key: 'hasSpecialChar', label: 'One special character' },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center gap-1.5">
                {validation.meetsRequirements[key as keyof typeof validation.meetsRequirements] ? (
                  <CheckCircle size={14} weight="fill" className="text-success shrink-0" />
                ) : (
                  <XCircle size={14} weight="fill" className="text-muted-foreground shrink-0" />
                )}
                <span className={cn(
                  'text-xs',
                  validation.meetsRequirements[key as keyof typeof validation.meetsRequirements]
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                )}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
