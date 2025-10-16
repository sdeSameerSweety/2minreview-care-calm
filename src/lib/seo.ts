import { useEffect } from 'react'

export interface SEOMetadata {
  title: string
  description: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'profile'
  siteName?: string
  locale?: 'en_IN' | 'hi_IN'
  author?: string
  publishedTime?: string
  modifiedTime?: string
  keywords?: string[]
}

export interface StructuredData {
  '@context': string
  '@type': string
  [key: string]: any
}

export const DEFAULT_SEO: SEOMetadata = {
  title: '2minreview - India\'s Most Trusted Career Transformation Platform',
  description: 'Transform your career with authentic reviews, AI-powered guidance, and a supportive community. India\'s most trusted platform for students and professionals.',
  image: '/og-image.png',
  url: 'https://2minreview.in',
  type: 'website',
  siteName: '2minreview',
  locale: 'en_IN',
}

export function useSEO(metadata: Partial<SEOMetadata> = {}) {
  useEffect(() => {
    const seo = { ...DEFAULT_SEO, ...metadata }
    
    document.title = seo.title
    
    updateMetaTag('name', 'description', seo.description)
    
    if (seo.keywords) {
      updateMetaTag('name', 'keywords', seo.keywords.join(', '))
    }
    
    updateMetaTag('property', 'og:title', seo.title)
    updateMetaTag('property', 'og:description', seo.description)
    updateMetaTag('property', 'og:type', seo.type || 'website')
    updateMetaTag('property', 'og:site_name', seo.siteName || '2minreview')
    updateMetaTag('property', 'og:locale', seo.locale || 'en_IN')
    
    if (seo.image) {
      updateMetaTag('property', 'og:image', seo.image)
      updateMetaTag('property', 'og:image:width', '1200')
      updateMetaTag('property', 'og:image:height', '630')
    }
    
    if (seo.url) {
      updateMetaTag('property', 'og:url', seo.url)
      updateLinkTag('canonical', seo.url)
    }
    
    updateMetaTag('name', 'twitter:card', 'summary_large_image')
    updateMetaTag('name', 'twitter:title', seo.title)
    updateMetaTag('name', 'twitter:description', seo.description)
    
    if (seo.image) {
      updateMetaTag('name', 'twitter:image', seo.image)
    }
    
    if (seo.author) {
      updateMetaTag('name', 'author', seo.author)
    }
    
    if (seo.publishedTime) {
      updateMetaTag('property', 'article:published_time', seo.publishedTime)
    }
    
    if (seo.modifiedTime) {
      updateMetaTag('property', 'article:modified_time', seo.modifiedTime)
    }
  }, [metadata])
}

function updateMetaTag(attribute: string, key: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`)
  
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  
  element.setAttribute('content', content)
}

function updateLinkTag(rel: string, href: string) {
  let element = document.querySelector(`link[rel="${rel}"]`)
  
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  
  element.setAttribute('href', href)
}

export function addStructuredData(data: StructuredData) {
  const scriptId = `structured-data-${data['@type']}`
  let script = document.getElementById(scriptId) as HTMLScriptElement
  
  if (!script) {
    script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  
  script.textContent = JSON.stringify(data)
}

export function removeStructuredData(type: string) {
  const scriptId = `structured-data-${type}`
  const script = document.getElementById(scriptId)
  
  if (script) {
    script.remove()
  }
}

export function getOrganizationSchema(): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '2minreview',
    url: 'https://2minreview.in',
    logo: 'https://2minreview.in/logo.png',
    description: 'India\'s most trusted career transformation platform with authentic reviews, AI-powered guidance, and supportive community.',
    sameAs: [
      'https://twitter.com/2minreview',
      'https://linkedin.com/company/2minreview',
      'https://instagram.com/2minreview',
      'https://facebook.com/2minreview'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-80-1234-5678',
      contactType: 'customer support',
      email: 'support@2minreview.in',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi']
    }
  }
}

export function getReviewSchema(review: {
  author: string
  rating: number
  reviewBody: string
  itemReviewed: {
    name: string
    type: 'CollegeOrUniversity' | 'EducationalOrganization' | 'Course'
  }
  datePublished: string
}): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: review.author
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1
    },
    reviewBody: review.reviewBody,
    itemReviewed: {
      '@type': review.itemReviewed.type,
      name: review.itemReviewed.name
    },
    datePublished: review.datePublished
  }
}

export function getBreadcrumbSchema(items: Array<{ name: string; url: string }>): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  }
}

export function getFAQSchema(faqs: Array<{ question: string; answer: string }>): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }
}

export function getEducationalOrganizationSchema(college: {
  name: string
  description: string
  address: string
  rating: number
  reviewCount: number
}): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: college.name,
    description: college.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: college.address
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: college.rating,
      reviewCount: college.reviewCount,
      bestRating: 5,
      worstRating: 1
    }
  }
}
