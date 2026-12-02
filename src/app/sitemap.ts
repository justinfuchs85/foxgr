import type { MetadataRoute } from 'next'
import { getPayloadClient } from '@/lib/payload'
import { getPublishedServicePages } from '@/lib/service-pages'
import { absoluteUrl } from '@/lib/site'
import { getPublishedPages } from '@/sitekit/lib/data'
import { urlBuilders } from '@/sitekit/lib/links'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const payload = await getPayloadClient()
    const [pages, homepage, cmsPages] = await Promise.all([
      getPublishedServicePages(),
      payload.findGlobal({ slug: 'homepage', depth: 0, overrideAccess: false }),
      getPublishedPages(),
    ])
    return [
      { url: absoluteUrl('/'), lastModified: homepage.updatedAt ?? undefined, changeFrequency: 'monthly', priority: 1 },
      ...pages
        .filter((p) => p.slug)
        .map((p) => ({
          url: absoluteUrl(`/what-we-do/${p.slug}`),
          lastModified: p.updatedAt,
          changeFrequency: 'monthly' as const,
          priority: p.featured === false ? 0.6 : 0.8,
        })),
      ...cmsPages
        .filter((p) => !p.meta?.noIndex && !p.meta?.canonical)
        .map((p) => ({
          url: absoluteUrl(urlBuilders.pages(p)),
          lastModified: p.updatedAt,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        })),
      { url: absoluteUrl('/privacy'), changeFrequency: 'yearly', priority: 0.2 },
    ]
  } catch {
    // No database at build time: still publish the homepage.
    return [{ url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 }]
  }
}
