import { useEffect } from 'react'
import { getCoreWebVitals, logPerformanceMetrics } from '@/lib/performance'

interface WebVitals {
  lcp?: number
  fid?: number
  cls?: number
}

export function PerformanceMonitor() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      setTimeout(() => {
        logPerformanceMetrics()
        getCoreWebVitals().then((vitals) => {
          const webVitals = vitals as WebVitals
          console.group('Core Web Vitals')
          console.log('LCP (Largest Contentful Paint):', webVitals.lcp ? `${webVitals.lcp.toFixed(2)}ms` : 'N/A', '(Target: < 2500ms)')
          console.log('FID (First Input Delay):', webVitals.fid ? `${webVitals.fid.toFixed(2)}ms` : 'N/A', '(Target: < 100ms)')
          console.log('CLS (Cumulative Layout Shift):', webVitals.cls ? webVitals.cls.toFixed(3) : 'N/A', '(Target: < 0.1)')
          console.groupEnd()
        })
      }, 3000)
    }
  }, [])

  return null
}
