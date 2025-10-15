import { Separator } from '@/components/ui/separator'
import { GithubLogo, TwitterLogo, LinkedinLogo, InstagramLogo } from '@phosphor-icons/react'
import { Language, translations } from '@/lib/translations'

interface FooterProps {
  language: Language
}

export function Footer({ language }: FooterProps) {
  const t = translations[language]

  const footerLinks = {
    product: [
      { label: t.footer.product, items: [t.nav.reviews, t.nav.aiGuidance, t.nav.community, t.nav.training] },
    ],
    company: [
      { label: t.footer.company, items: [t.footer.about, t.footer.careers, t.footer.blog] },
    ],
    support: [
      { label: t.footer.support, items: [t.footer.help, t.footer.faq, t.footer.contact] },
    ],
    legal: [
      { label: t.footer.legal, items: [t.footer.privacy, t.footer.terms] },
    ],
  }

  const socialLinks = [
    { icon: GithubLogo, href: '#', label: 'GitHub' },
    { icon: TwitterLogo, href: '#', label: 'Twitter' },
    { icon: LinkedinLogo, href: '#', label: 'LinkedIn' },
    { icon: InstagramLogo, href: '#', label: 'Instagram' },
  ]

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
          <div className="col-span-2">
            <div className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-bold text-foreground">2min</span>
              <span className="text-2xl font-bold text-secondary">review</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs mb-6">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                >
                  <social.icon size={20} weight="regular" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, sections]) => (
            <div key={key}>
              {sections.map((section) => (
                <div key={section.label}>
                  <h3 className="font-semibold text-foreground mb-4">{section.label}</h3>
                  <ul className="space-y-3">
                    {section.items.map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors duration-200">
              {t.footer.privacy}
            </a>
            <a href="#" className="hover:text-primary transition-colors duration-200">
              {t.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
