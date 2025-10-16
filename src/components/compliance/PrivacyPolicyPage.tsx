import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ShieldCheck } from '@phosphor-icons/react'
import { CURRENT_PRIVACY_POLICY_VERSION } from '@/lib/compliance'

interface PrivacyPolicyPageProps {
  onBack?: () => void
}

export function PrivacyPolicyPage({ onBack }: PrivacyPolicyPageProps) {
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
              <h1 className="text-3xl font-bold">Privacy Policy</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline">Version {CURRENT_PRIVACY_POLICY_VERSION}</Badge>
                <span className="text-sm text-muted-foreground">
                  Last updated: {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground">
            At 2minreview, we take your privacy seriously. This policy explains how we collect, use, and protect your personal information.
          </p>
        </div>
        
        <Card>
          <CardContent className="p-8 prose prose-sm max-w-none">
            <h2>1. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us, including:
            </p>
            <ul>
              <li><strong>Account Information:</strong> Name, email address, phone number, date of birth</li>
              <li><strong>Profile Information:</strong> Education details, work experience, career goals</li>
              <li><strong>User Content:</strong> Reviews, posts, comments, and messages</li>
              <li><strong>Usage Data:</strong> How you interact with our platform, pages visited, features used</li>
              <li><strong>Device Information:</strong> Browser type, operating system, IP address</li>
            </ul>
            
            <h2>2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Provide and improve our services</li>
              <li>Personalize your experience with AI-powered recommendations</li>
              <li>Send you important updates and notifications</li>
              <li>Moderate content and prevent fraud</li>
              <li>Analyze platform usage and trends</li>
              <li>Communicate with you about new features and offers (with your consent)</li>
            </ul>
            
            <h2>3. Data Sharing and Disclosure</h2>
            <p>
              We do <strong>not sell</strong> your personal information. We may share your information only in the following circumstances:
            </p>
            <ul>
              <li><strong>With Your Consent:</strong> When you explicitly agree to share information</li>
              <li><strong>Service Providers:</strong> Trusted third parties who help us operate our platform (hosting, analytics, payment processing)</li>
              <li><strong>Legal Requirements:</strong> When required by law, court order, or government request</li>
              <li><strong>Business Transfers:</strong> In case of merger, acquisition, or sale of assets</li>
              <li><strong>Safety & Security:</strong> To protect the rights and safety of our users and the public</li>
            </ul>
            
            <h2>4. Your Rights Under DPDP Act 2023</h2>
            <p>As a user in India, you have the following rights:</p>
            <ul>
              <li><strong>Right to Access:</strong> Request a copy of your personal data</li>
              <li><strong>Right to Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Right to Erasure:</strong> Request deletion of your account and data</li>
              <li><strong>Right to Data Portability:</strong> Receive your data in a machine-readable format</li>
              <li><strong>Right to Withdraw Consent:</strong> Opt-out of marketing communications or data processing</li>
              <li><strong>Right to Grievance Redressal:</strong> File complaints about data handling</li>
            </ul>
            <p>
              To exercise these rights, contact us at <a href="mailto:privacy@2minreview.com">privacy@2minreview.com</a>
            </p>
            
            <h2>5. Children's Privacy (Under 18)</h2>
            <p>
              Users under 18 years of age require <strong>verifiable parental consent</strong> to use our platform. We:
            </p>
            <ul>
              <li>Request parent/guardian email during signup</li>
              <li>Send consent forms to parents with OTP verification</li>
              <li>Provide clear information about data collected from minors</li>
              <li>Conduct annual re-verification of parental consent</li>
              <li>Allow parents to review, modify, or delete their child's data at any time</li>
            </ul>
            
            <h2>6. Cookies and Tracking</h2>
            <p>We use cookies and similar technologies to:</p>
            <ul>
              <li><strong>Essential Cookies:</strong> Required for authentication and security (always active)</li>
              <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
              <li><strong>Analytics Cookies:</strong> Understand how you use our platform</li>
              <li><strong>Marketing Cookies:</strong> Deliver personalized content (requires your consent)</li>
            </ul>
            <p>
              You can manage cookie preferences in your account settings or through your browser settings.
            </p>
            
            <h2>7. Data Security</h2>
            <p>We protect your data using industry-standard security measures:</p>
            <ul>
              <li><strong>Encryption:</strong> HTTPS/TLS for data in transit, AES-256 for data at rest</li>
              <li><strong>Password Protection:</strong> Bcrypt hashing with salt (12 rounds)</li>
              <li><strong>Access Controls:</strong> Role-based permissions and audit logs</li>
              <li><strong>Regular Audits:</strong> Security assessments and vulnerability scans</li>
              <li><strong>2FA:</strong> Optional two-factor authentication for enhanced security</li>
            </ul>
            
            <h2>8. Data Retention</h2>
            <p>
              We retain your personal data only as long as necessary to provide our services and comply with legal obligations:
            </p>
            <ul>
              <li><strong>Active Accounts:</strong> Data retained while account is active</li>
              <li><strong>Inactive Accounts:</strong> After 3 years of inactivity, we may delete or anonymize data</li>
              <li><strong>Deleted Accounts:</strong> 30-day grace period, then permanent deletion</li>
              <li><strong>Legal Requirements:</strong> Some data may be retained longer for compliance purposes</li>
            </ul>
            
            <h2>9. International Data Transfers</h2>
            <p>
              Your data is primarily stored in India. If we transfer data internationally, we ensure adequate safeguards are in place.
            </p>
            
            <h2>10. Third-Party Links</h2>
            <p>
              Our platform may contain links to external websites. We are not responsible for the privacy practices of these sites. Please review their policies independently.
            </p>
            
            <h2>11. Data Breach Notification</h2>
            <p>
              In the unlikely event of a data breach affecting your personal information, we will:
            </p>
            <ul>
              <li>Notify you within 72 hours of discovering the breach</li>
              <li>Explain what data was compromised and potential risks</li>
              <li>Provide steps you should take to protect yourself</li>
              <li>Report to relevant authorities as required by law</li>
            </ul>
            
            <h2>12. Changes to This Policy</h2>
            <p>
              We may update this policy from time to time. We will notify you of significant changes via email or in-app notification. Continued use after changes constitutes acceptance.
            </p>
            
            <h2>13. Contact Us</h2>
            <p>
              For questions, concerns, or requests regarding this Privacy Policy or your data:
            </p>
            <ul>
              <li><strong>Email:</strong> privacy@2minreview.com</li>
              <li><strong>Data Protection Officer:</strong> dpo@2minreview.com</li>
              <li><strong>Address:</strong> 2minreview India Pvt. Ltd., Mumbai, Maharashtra, India</li>
              <li><strong>Grievance Officer:</strong> Available Mon-Fri, 9 AM - 6 PM IST</li>
            </ul>
            
            <div className="mt-8 p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium mb-2">Effective Date</p>
              <p className="text-sm text-muted-foreground">
                This Privacy Policy is effective as of {new Date().toLocaleDateString()} and applies to all users of the 2minreview platform.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
