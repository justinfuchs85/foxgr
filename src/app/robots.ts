import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { getSiteSettings } from '@/sitekit/lib/data'

const PRIVATE = ['/admin', '/api/', '/next/']

/**
 * Open to search engines and to AI assistants' crawlers, both for live answers and for
 * training, so the practice shows up when someone asks an assistant for help.
 */
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
  'MistralAI-User',
  'DuckAssistBot',
]

export const revalidate = 3600

export default async function robots(): Promise<MetadataRoute.Robots> {
  // Preview deployments, and sites with indexing switched off in Site Settings, stay out of search.
  const isProduction = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production'
  const settings = await getSiteSettings()
  if (!isProduction || settings?.allowIndexing === false) {
    return { rules: [{ userAgent: '*', disallow: '/' }] }
  }
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: PRIVATE },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}
