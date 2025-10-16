import { useEffect, useState, useRef, useCallback } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const targetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = targetRef.current
    if (!target) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, options)

    observer.observe(target)

    return () => {
      observer.unobserve(target)
    }
  }, [options])

  return { targetRef, isIntersecting }
}

export function useLazyLoad() {
  const { targetRef, isIntersecting } = useIntersectionObserver({
    rootMargin: '50px',
    threshold: 0.01
  })

  return { ref: targetRef, shouldLoad: isIntersecting }
}

export function useImagePreload(srcs: string[]) {
  useEffect(() => {
    srcs.forEach(src => {
      const img = new Image()
      img.src = src
    })
  }, [srcs])
}

export function usePrefetch(url: string) {
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'prefetch'
    link.href = url
    document.head.appendChild(link)

    return () => {
      document.head.removeChild(link)
    }
  }, [url])
}

export function measurePerformance() {
  if (typeof window === 'undefined' || !window.performance) return null

  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
  if (!navigation) return null

  const metrics = {
    dns: navigation.domainLookupEnd - navigation.domainLookupStart,
    tcp: navigation.connectEnd - navigation.connectStart,
    ttfb: navigation.responseStart - navigation.requestStart,
    download: navigation.responseEnd - navigation.responseStart,
    domInteractive: navigation.domInteractive - navigation.fetchStart,
    domComplete: navigation.domComplete - navigation.fetchStart,
    loadComplete: navigation.loadEventEnd - navigation.fetchStart,
  }

  return metrics
}

export function reportWebVitals(metric: any) {
  console.log('Web Vitals:', metric)
}

export function getCoreWebVitals() {
  return new Promise((resolve) => {
    const vitals: any = {}

    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'largest-contentful-paint') {
            vitals.lcp = entry.startTime
          }
          if (entry.entryType === 'first-input') {
            vitals.fid = (entry as any).processingStart - entry.startTime
          }
          if (entry.entryType === 'layout-shift' && !(entry as any).hadRecentInput) {
            vitals.cls = (vitals.cls || 0) + (entry as any).value
          }
        }

        if (vitals.lcp && vitals.fid && vitals.cls !== undefined) {
          resolve(vitals)
        }
      })

      observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] })

      setTimeout(() => resolve(vitals), 5000)
    } else {
      resolve(vitals)
    }
  })
}

export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastRun = useRef(Date.now())

  return useCallback(
    ((...args) => {
      const now = Date.now()
      if (now - lastRun.current >= delay) {
        callback(...args)
        lastRun.current = now
      }
    }) as T,
    [callback, delay]
  )
}

export function preconnect(url: string) {
  const link = document.createElement('link')
  link.rel = 'preconnect'
  link.href = url
  link.crossOrigin = 'anonymous'
  document.head.appendChild(link)
}

export function preloadFont(url: string) {
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'font'
  link.type = 'font/woff2'
  link.href = url
  link.crossOrigin = 'anonymous'
  document.head.appendChild(link)
}

export function getBundleSize(): number {
  if (typeof performance === 'undefined') return 0
  
  const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  let totalSize = 0
  
  resources.forEach(resource => {
    if (resource.name.includes('.js') || resource.name.includes('.css')) {
      totalSize += resource.transferSize || 0
    }
  })
  
  return totalSize
}

export function logPerformanceMetrics() {
  const metrics = measurePerformance()
  const bundleSize = getBundleSize()
  
  console.group('Performance Metrics')
  console.table(metrics)
  console.log(`Bundle Size: ${(bundleSize / 1024).toFixed(2)} KB`)
  console.groupEnd()
}
