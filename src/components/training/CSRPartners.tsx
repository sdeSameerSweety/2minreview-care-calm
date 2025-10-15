import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Building, Handshake } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

const partners = [
  { name: 'TCS', logo: 'TCS' },
  { name: 'Infosys', logo: 'Infosys' },
  { name: 'Wipro', logo: 'Wipro' },
  { name: 'Google', logo: 'Google' },
  { name: 'Microsoft', logo: 'Microsoft' },
  { name: 'Amazon', logo: 'Amazon' },
  { name: 'Reliance', logo: 'Reliance' },
  { name: 'Tata Group', logo: 'Tata' }
]

export function CSRPartners() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powered By Leading Companies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our CSR partners make this program possible through their commitment to entrepreneurship development
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8 flex items-center justify-center h-32">
                  <div className="text-center">
                    <Building className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="font-semibold text-sm">{partner.name}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <CardContent className="p-8">
              <Handshake className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-3">Become a CSR Partner</h3>
              <p className="text-muted-foreground mb-6">
                Join us in empowering the next generation of Indian entrepreneurs. 
                Fulfill your CSR obligations while creating measurable social impact.
              </p>
              <Button size="lg">
                Partner With Us
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
