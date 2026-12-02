import { unstable_cache } from 'next/cache'
import type { Navigation, Page, Redirect, SiteSetting } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'
import { NAVIGATION_TAG, PAGES_TAG, REDIRECTS_TAG, SITE_SETTINGS_TAG } from '../hooks/revalidate'
import { resolveLink, type ResolvedLink, urlBuilders } from './links'

/** Never let a missing database (first build, local without seed) take the site down. */
async function orNull<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn()
  } catch {
    return null
  }
}

export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSetting | null> =>
    orNull(async () => (await getPayloadClient()).findGlobal({ slug: 'site-settings', depth: 1 })),
  ['sitekit-site-settings-v1'],
  { tags: [SITE_SETTINGS_TAG] },
)

export const getNavigationGlobal = unstable_cache(
  async (): Promise<Navigation | null> =>
    orNull(async () => (await getPayloadClient()).findGlobal({ slug: 'navigation', depth: 1 })),
  ['sitekit-navigation-v1'],
  { tags: [NAVIGATION_TAG, PAGES_TAG] },
)

const normalizePath = (path: string) => `/${path.split('/').filter(Boolean).join('/')}`

async function findPage(path: string, draft: boolean): Promise<Page | null> {
  const payload = await getPayloadClient()
  const target = normalizePath(path)
  const result = await payload.find({
    collection: 'pages',
    // An ancestor's breadcrumbs don't include its children, but a child's include the ancestor,
    // so match on any crumb and keep the doc whose last crumb is exactly this path.
    where: { 'breadcrumbs.url': { equals: target } },
    depth: 2,
    limit: 10,
    draft,
    overrideAccess: draft,
  })
  return result.docs.find((doc) => urlBuilders.pages(doc) === target) ?? null
}

export async function getPageByPath(path: string): Promise<Page | null> {
  const key = normalizePath(path)
  return unstable_cache(() => orNull(() => findPage(key, false)), ['sitekit-page-v1', key], {
    tags: [PAGES_TAG],
  })()
}

/** Uncached latest draft. Only call in draft mode, which /next/preview gates behind a CMS sign-in. */
export const getPageDraft = (path: string) => findPage(path, true)

export const getPublishedPages = unstable_cache(
  async () =>
    (await orNull(async () => {
      const payload = await getPayloadClient()
      const result = await payload.find({
        collection: 'pages',
        depth: 0,
        limit: 1000,
        overrideAccess: false,
        select: { slug: true, breadcrumbs: true, updatedAt: true, meta: true, title: true, parent: true },
      })
      return result.docs
    })) ?? [],
  ['sitekit-published-pages-v1'],
  { tags: [PAGES_TAG] },
)

const getRedirects = unstable_cache(
  async (): Promise<Redirect[]> =>
    (await orNull(async () => {
      const payload = await getPayloadClient()
      return (await payload.find({ collection: 'redirects', depth: 1, limit: 2000, pagination: false })).docs
    })) ?? [],
  ['sitekit-redirects-v1'],
  { tags: [REDIRECTS_TAG, PAGES_TAG] },
)

/** Where an old URL should go now, if a redirect matches it. Trailing slashes are ignored. */
export async function findRedirect(path: string): Promise<{ to: string; permanent: boolean } | null> {
  const target = normalizePath(path)
  const redirect = (await getRedirects()).find((r) => normalizePath(r.from) === target)
  if (!redirect?.to) return null
  const resolved = resolveLink({ ...redirect.to, label: '' })
  if (!resolved || normalizePath(resolved.href) === target) return null
  return { to: resolved.href, permanent: redirect.type !== '302' }
}

export type { ResolvedLink }
