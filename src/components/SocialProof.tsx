import { AnimatedCounter } from './AnimatedCounter'
import { Users, Star, Trophy } from '@phosphor-icons/react'
import { Language, translations } from '@/lib/translations'

interface SocialProofProps {
  language: Language
}

export function SocialProof({ language }: SocialProofProps) {
  const t = translations[language]

  const stats = [
    {
      icon: Users,
      value: 50000,
      suffix: '+',
      label: t.social.users,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Star,
      value: 25000,
      suffix: '+',
      label: t.social.reviews,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Trophy,
      value: 10000,
      suffix: '+',
      label: t.social.success,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            {t.social.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={`${stat.bgColor} ${stat.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto`}>
                <stat.icon size={32} weight="duotone" />
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-foreground">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-muted-foreground font-medium mt-2">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
