export interface SitemapURL {
  loc: string
  lastmod?: string
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: number
}

export function generateSitemap(urls: SitemapURL[]): string {
  const urlEntries = urls.map(url => {
    return `  <url>
    <loc>${url.loc}</loc>${url.lastmod ? `
    <lastmod>${url.lastmod}</lastmod>` : ''}${url.changefreq ? `
    <changefreq>${url.changefreq}</changefreq>` : ''}${url.priority !== undefined ? `
    <priority>${url.priority}</priority>` : ''}
  </url>`
  }).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`
}

export function getDefaultSitemapURLs(): SitemapURL[] {
  const baseURL = 'https://2minreview.in'
  const today = new Date().toISOString().split('T')[0]

  return [
    {
      loc: baseURL,
      lastmod: today,
      changefreq: 'daily',
      priority: 1.0
    },
    {
      loc: `${baseURL}/reviews`,
      lastmod: today,
      changefreq: 'hourly',
      priority: 0.9
    },
    {
      loc: `${baseURL}/discovery`,
      lastmod: today,
      changefreq: 'daily',
      priority: 0.9
    },
    {
      loc: `${baseURL}/pricing`,
      lastmod: today,
      changefreq: 'weekly',
      priority: 0.8
    },
    {
      loc: `${baseURL}/training`,
      lastmod: today,
      changefreq: 'weekly',
      priority: 0.8
    },
    {
      loc: `${baseURL}/privacy-policy`,
      lastmod: today,
      changefreq: 'monthly',
      priority: 0.5
    },
    {
      loc: `${baseURL}/security`,
      lastmod: today,
      changefreq: 'monthly',
      priority: 0.5
    },
  ]
}

export function generateRobotsTxt(sitemapURL: string): string {
  return `# 2minreview Robots.txt
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Disallow: /dashboard/

Sitemap: ${sitemapURL}

# Crawl-delay (optional, in seconds)
Crawl-delay: 1`
}
