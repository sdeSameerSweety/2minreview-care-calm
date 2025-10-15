import { Card } from '@/components/ui/card'
import { ShieldCheck, Sparkle, UsersThree } from '@phosphor-icons/react'
import { Language, translations } from '@/lib/translations'

interface ValuePropositionProps {
  language: Language
}

export function ValueProposition({ language }: ValuePropositionProps) {
  const t = translations[language]

  const values = [
    {
      icon: ShieldCheck,
      title: t.values.trust.title,
      description: t.values.trust.description,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Sparkle,
      title: t.values.ai.title,
      description: t.values.ai.description,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: UsersThree,
      title: t.values.community.title,
      description: t.values.community.description,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            {t.values.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.values.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {values.map((value, index) => (
            <Card
              key={value.title}
              className="p-6 md:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-border/50 bg-card animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="space-y-4">
                <div className={`${value.bgColor} ${value.color} w-14 h-14 rounded-lg flex items-center justify-center`}>
                  <value.icon size={32} weight="duotone" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
