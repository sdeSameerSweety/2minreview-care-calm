export type Language = 'en' | 'hi'

export const translations = {
  en: {
    nav: {
      home: 'Home',
      reviews: 'Reviews',
      aiGuidance: 'AI Guidance',
      community: 'Community',
      training: 'Training',
      pricing: 'Pricing',
      signIn: 'Sign In',
      signUp: 'Sign Up',
    },
    hero: {
      title: "India's Most Trusted",
      titleHighlight: 'Career Transformation',
      titleEnd: 'Platform',
      subtitle: 'Ekta Hi Bal Hai - Empowering students, professionals & entrepreneurs with authentic reviews, AI-powered guidance, and community support',
      ctaPrimary: 'Sign Up Free',
      ctaSecondary: 'See How It Works',
    },
    values: {
      title: 'Why Choose 2minreview?',
      subtitle: 'Everything you need to make informed career decisions',
      trust: {
        title: 'Authentic Reviews',
        description: 'Verified reviews from real users. No fake reviews, no paid promotions - just honest experiences.',
      },
      ai: {
        title: 'AI-Powered Guidance',
        description: 'Get personalized career recommendations powered by advanced AI technology tailored to your goals.',
      },
      community: {
        title: 'Strong Community',
        description: 'Join thousands of like-minded individuals supporting each other on their career journeys.',
      },
    },
    social: {
      title: 'Trusted by Thousands',
      users: 'Active Users',
      reviews: 'Verified Reviews',
      success: 'Success Stories',
    },
    footer: {
      tagline: 'Empowering careers through authentic reviews and community support',
      product: 'Product',
      company: 'Company',
      support: 'Support',
      legal: 'Legal',
      about: 'About Us',
      careers: 'Careers',
      blog: 'Blog',
      contact: 'Contact',
      help: 'Help Center',
      faq: 'FAQ',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      copyright: '2024 2minreview. All rights reserved.',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      reviews: 'समीक्षाएं',
      aiGuidance: 'AI मार्गदर्शन',
      community: 'समुदाय',
      training: 'प्रशिक्षण',
      pricing: 'मूल्य',
      signIn: 'साइन इन',
      signUp: 'साइन अप',
    },
    hero: {
      title: 'भारत का सबसे भरोसेमंद',
      titleHighlight: 'करियर परिवर्तन',
      titleEnd: 'प्लेटफॉर्म',
      subtitle: 'एकता ही बल है - छात्रों, पेशेवरों और उद्यमियों को प्रामाणिक समीक्षाओं, AI-संचालित मार्गदर्शन और सामुदायिक समर्थन के साथ सशक्त बनाना',
      ctaPrimary: 'मुफ्त साइन अप करें',
      ctaSecondary: 'यह कैसे काम करता है',
    },
    values: {
      title: '2minreview क्यों चुनें?',
      subtitle: 'सूचित करियर निर्णय लेने के लिए आपको जो कुछ भी चाहिए',
      trust: {
        title: 'प्रामाणिक समीक्षाएं',
        description: 'वास्तविक उपयोगकर्ताओं से सत्यापित समीक्षाएं। कोई नकली समीक्षा नहीं, कोई भुगतान प्रचार नहीं - बस ईमानदार अनुभव।',
      },
      ai: {
        title: 'AI-संचालित मार्गदर्शन',
        description: 'आपके लक्ष्यों के अनुरूप उन्नत AI तकनीक द्वारा संचालित व्यक्तिगत करियर सिफारिशें प्राप्त करें।',
      },
      community: {
        title: 'मजबूत समुदाय',
        description: 'अपनी करियर यात्रा पर एक-दूसरे का समर्थन करने वाले हजारों समान विचारधारा वाले लोगों से जुड़ें।',
      },
    },
    social: {
      title: 'हजारों द्वारा विश्वसनीय',
      users: 'सक्रिय उपयोगकर्ता',
      reviews: 'सत्यापित समीक्षाएं',
      success: 'सफलता की कहानियां',
    },
    footer: {
      tagline: 'प्रामाणिक समीक्षाओं और सामुदायिक समर्थन के माध्यम से करियर को सशक्त बनाना',
      product: 'उत्पाद',
      company: 'कंपनी',
      support: 'समर्थन',
      legal: 'कानूनी',
      about: 'हमारे बारे में',
      careers: 'करियर',
      blog: 'ब्लॉग',
      contact: 'संपर्क',
      help: 'सहायता केंद्र',
      faq: 'सामान्य प्रश्न',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      copyright: '2024 2minreview. सर्वाधिकार सुरक्षित।',
    },
  },
}

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split('.')
  let value: any = translations[lang]
  
  for (const k of keys) {
    value = value?.[k]
  }
  
  return value || key
}
