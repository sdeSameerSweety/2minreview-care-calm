import { Card } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major payment methods through Razorpay including Credit/Debit cards, UPI, Net Banking, and popular wallets like Paytm, PhonePe, Google Pay, and more.'
  },
  {
    question: 'What is your refund policy?',
    answer: 'We offer a 30-day money-back guarantee on all premium plans. If you\'re not satisfied with your subscription for any reason, contact us within 30 days of purchase for a full refund.'
  },
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer: 'Yes! You can upgrade your plan at any time and the change will take effect immediately with pro-rated billing. If you downgrade, the change will take effect at the end of your current billing period to ensure you get full value from your current plan.'
  },
  {
    question: 'What happens when I cancel my subscription?',
    answer: 'If you cancel your subscription, you\'ll continue to have access to all premium features until the end of your current billing period. After that, your account will revert to the Free plan. You can reactivate your subscription at any time.'
  },
  {
    question: 'Do you offer student discounts?',
    answer: 'Our Student Premium plan is already designed with students in mind and priced affordably. We verify student status during signup to ensure genuine students get the best value.'
  },
  {
    question: 'Is my payment information secure?',
    answer: 'Absolutely. We use Razorpay, India\'s most trusted payment gateway, which is PCI DSS compliant. We never store your complete card details on our servers. All transactions are encrypted and secure.'
  },
  {
    question: 'Can I switch between monthly and annual billing?',
    answer: 'Yes, you can change your billing cycle when you renew your subscription. Annual billing saves you 17% compared to monthly billing.'
  },
  {
    question: 'Do you provide invoices and GST receipts?',
    answer: 'Yes, we provide GST-compliant invoices for all transactions. You can download your invoice from your billing history or we\'ll email it to you after each payment.'
  },
  {
    question: 'What happens to my team accounts if I downgrade from Enterprise?',
    answer: 'If you downgrade from Enterprise to another plan, the additional team accounts will be deactivated at the end of your billing period. Team members will receive advance notification and can create their own individual accounts.'
  },
  {
    question: 'How do I contact sales for Enterprise plans?',
    answer: 'You can reach our sales team at sales@2minreview.com or click the "Contact Sales" button on the Enterprise plan card. We\'ll schedule a call to discuss your needs and provide a customized solution.'
  }
]

export function PricingFAQ() {
  return (
    <Card className="p-8">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`}>
            <AccordionTrigger className="text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  )
}
