/** A link as stored by linkField, with its reference populated (depth ≥ 1) or not. */
export type SiteLinkData = {
  type?: 'reference' | 'custom' | null
  newTab?: boolean | null
  reference?: { relationTo: string; value: number | string | object } | null
  url?: string | null
  label?: string | null
}

export type ResolvedLink = { href: string; label: string; newTab: boolean }

type Doc = { slug?: string | null; breadcrumbs?: { url?: string | null }[] | null }

/**
 * How each linkable collection turns into a URL. Sites with other routes register them here
 * (a client site with /blog/[slug] would add `posts: (d) => \`/blog/${d.slug}\``).
 */
export const urlBuilders: Record<string, (doc: Doc) => string> = {
  pages: (doc) => doc.breadcrumbs?.at(-1)?.url || `/${doc.slug ?? ''}`,
  'service-pages': (doc) => `/what-we-do/${doc.slug ?? ''}`,
}

export function resolveLink(link?: SiteLinkData | null): ResolvedLink | null {
  if (!link) return null
  const label = link.label ?? ''
  const newTab = Boolean(link.newTab)

  if (link.type === 'custom') {
    return link.url ? { href: link.url, label, newTab } : null
  }

  const ref = link.reference
  // An unpopulated or unpublished reference has no URL to give; drop the link rather than 404.
  if (!ref || typeof ref.value !== 'object' || ref.value === null) return null
  const build = urlBuilders[ref.relationTo]
  return build ? { href: build(ref.value as Doc), label, newTab } : null
}

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:')
