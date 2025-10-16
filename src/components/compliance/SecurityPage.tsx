import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ShieldCheck, Lock, Certificate, Eye, FileText } from '@phosphor-icons/react'

interface SecurityPageProps {
  onBack?: () => void
}

export function SecurityPage({ onBack }: SecurityPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl p-6 space-y-6">
        {onBack && (
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft size={16} className="mr-2" />
            Back
          </Button>
        )}
        
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <ShieldCheck size={32} weight="fill" className="text-primary" />
            <div>
              <h1 className="text-3xl font-bold">How We Keep You Safe</h1>
              <p className="text-muted-foreground mt-1">
                Transparency about our security practices and compliance
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock size={24} className="text-primary" />
              </div>
              <Badge variant="default" className="mb-2">256-bit Encryption</Badge>
              <p className="text-sm text-muted-foreground">
                Military-grade encryption for all your data
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Certificate size={24} className="text-primary" />
              </div>
              <Badge variant="default" className="mb-2">DPDP Act Compliant</Badge>
              <p className="text-sm text-muted-foreground">
                Full compliance with India's data protection laws
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye size={24} className="text-primary" />
              </div>
              <Badge variant="default" className="mb-2">Regular Audits</Badge>
              <p className="text-sm text-muted-foreground">
                Continuous monitoring and security assessments
              </p>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardContent className="p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">🔐 Data Encryption</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Data in Transit:</strong> All data transmitted between your device and our servers is encrypted using TLS 1.3 (Transport Layer Security), the same technology used by banks.
                </p>
                <p>
                  <strong className="text-foreground">Data at Rest:</strong> Your data stored in our databases is encrypted using AES-256 encryption, a military-grade standard that would take billions of years to crack.
                </p>
                <p>
                  <strong className="text-foreground">Password Security:</strong> We never store your password in plain text. All passwords are hashed using bcrypt with 12 rounds of salting, making them virtually impossible to reverse.
                </p>
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold mb-4">🛡️ Account Security</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Two-Factor Authentication (2FA):</strong> Optional 2FA adds an extra layer of protection. Even if someone gets your password, they can't access your account without your authentication code.
                </p>
                <p>
                  <strong className="text-foreground">Session Management:</strong> Monitor all devices where you're logged in and log out remotely if needed. Each session is tracked with device information and location.
                </p>
                <p>
                  <strong className="text-foreground">Rate Limiting:</strong> We limit login attempts (5 per 15 minutes) and API requests to prevent brute-force attacks and abuse.
                </p>
                <p>
                  <strong className="text-foreground">CAPTCHA Protection:</strong> Suspicious activity triggers CAPTCHA challenges to prevent automated attacks.
                </p>
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold mb-4">📜 DPDP Act 2023 Compliance</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  We are fully compliant with India's Digital Personal Data Protection Act, 2023:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong className="text-foreground">Data Minimization:</strong> We only collect data necessary for our services</li>
                  <li><strong className="text-foreground">Parental Consent:</strong> Users under 18 require verifiable parental consent</li>
                  <li><strong className="text-foreground">Your Rights:</strong> Easy access to download, correct, or delete your data</li>
                  <li><strong className="text-foreground">Transparent Processing:</strong> Clear information about how we use your data</li>
                  <li><strong className="text-foreground">Breach Notification:</strong> 72-hour notification in case of data breaches</li>
                  <li><strong className="text-foreground">Grievance Redressal:</strong> Dedicated officer to handle your concerns</li>
                </ul>
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold mb-4">🔍 Regular Security Audits</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Vulnerability Scans:</strong> We run automated security scans weekly to detect potential vulnerabilities.
                </p>
                <p>
                  <strong className="text-foreground">Dependency Monitoring:</strong> All third-party libraries are continuously monitored for security patches.
                </p>
                <p>
                  <strong className="text-foreground">Access Logs:</strong> Every access to sensitive data is logged and audited for suspicious activity.
                </p>
                <p>
                  <strong className="text-foreground">Penetration Testing:</strong> Annual third-party security assessments to identify and fix vulnerabilities.
                </p>
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold mb-4">💳 Secure Payments</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <strong className="text-foreground">Razorpay Integration:</strong> All payments are processed through Razorpay, a PCI DSS compliant payment gateway trusted by millions.
                </p>
                <p>
                  <strong className="text-foreground">No Card Storage:</strong> We never store your credit card or banking information on our servers.
                </p>
                <p>
                  <strong className="text-foreground">Encrypted Transactions:</strong> All payment data is encrypted end-to-end during transmission.
                </p>
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold mb-4">🚨 Incident Response</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  In the unlikely event of a security incident:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>We will notify affected users within 72 hours</li>
                  <li>Provide clear information about what data was compromised</li>
                  <li>Explain steps we're taking to prevent future incidents</li>
                  <li>Offer guidance on protecting your account</li>
                  <li>Report to relevant authorities as required by law</li>
                </ul>
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-bold mb-4">👤 Your Role in Security</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>Security is a shared responsibility. You can help protect your account by:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Using a strong, unique password</li>
                  <li>Enabling two-factor authentication</li>
                  <li>Never sharing your password with anyone</li>
                  <li>Logging out on shared devices</li>
                  <li>Being cautious of phishing emails</li>
                  <li>Keeping your contact information up to date</li>
                  <li>Reporting suspicious activity immediately</li>
                </ul>
              </div>
            </section>
            
            <section className="pt-4 border-t">
              <h2 className="text-2xl font-bold mb-4">📞 Report Security Issues</h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  If you discover a security vulnerability or have concerns about your account security:
                </p>
                <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                  <p><strong className="text-foreground">Email:</strong> security@2minreview.com</p>
                  <p><strong className="text-foreground">Response Time:</strong> Within 24 hours</p>
                  <p className="text-sm">
                    We take all security reports seriously and appreciate responsible disclosure.
                  </p>
                </div>
              </div>
            </section>
          </CardContent>
        </Card>
        
        <div className="flex items-center justify-center gap-4 p-6 bg-muted/50 rounded-lg">
          <FileText size={24} className="text-muted-foreground" />
          <div className="flex-1">
            <h3 className="font-semibold">Want to learn more?</h3>
            <p className="text-sm text-muted-foreground">
              Read our detailed Privacy Policy and Terms of Service
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Privacy Policy</Button>
            <Button variant="outline" size="sm">Terms of Service</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
