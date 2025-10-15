import { Plus, Sparkle, Pencil, ChatCircle } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface FloatingActionButtonProps {
  type: 'ai' | 'review' | 'post' | 'custom'
  onClick: () => void
  label?: string
  customIcon?: React.ReactNode
  className?: string
}

export function FloatingActionButton({ 
  type, 
  onClick, 
  label,
  customIcon,
  className 
}: FloatingActionButtonProps) {
  const getIcon = () => {
    if (customIcon) return customIcon
    switch (type) {
      case 'ai':
        return <Sparkle weight="fill" className="w-6 h-6" />
      case 'review':
        return <Pencil weight="fill" className="w-6 h-6" />
      case 'post':
        return <ChatCircle weight="fill" className="w-6 h-6" />
      default:
        return <Plus weight="bold" className="w-6 h-6" />
    }
  }

  const getColor = () => {
    switch (type) {
      case 'ai':
        return 'bg-accent hover:bg-accent/90 text-accent-foreground'
      case 'review':
        return 'bg-primary hover:bg-primary/90 text-primary-foreground'
      case 'post':
        return 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
      default:
        return 'bg-primary hover:bg-primary/90 text-primary-foreground'
    }
  }

  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "fixed bottom-20 right-4 z-40 rounded-full shadow-lg transition-all duration-200",
        "active:scale-95 touch-manipulation md:bottom-6",
        "w-14 h-14 flex items-center justify-center",
        getColor(),
        className
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      aria-label={label || 'Action button'}
    >
      {getIcon()}
    </motion.button>
  )
}
