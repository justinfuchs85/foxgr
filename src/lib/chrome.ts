import type { Media, Navigation } from '@/payload-types'
import { getNavigationGlobal, getPublishedPages, getSiteSettings } from '@/sitekit/lib/data'
import { resolveLink, type ResolvedLink, type SiteLinkData, urlBuilders } from '@/sitekit/lib/links'
import { getServicePageNavigation, type ServiceNavItem } from '@/lib/service-pages'
import { SITE } from '@/lib/site'

/** Header and footer, fully resolved on the server so the client components just render links. */
export type Chrome = {
  header: { items: (ResolvedLink & { children: ResolvedLink[] })[]; button: ResolvedLink | null }
  footer: {
    tagline: string
    columns: { heading: string; links: ResolvedLink[] }[]
    contact: { email?: string; location?: string; social: ResolvedLink[] } | null
    legal: ResolvedLink[]
  }
  siteName: string
  logoInverse: string
}

const PLATFORM_LABELS: Record<string, string> = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  facebook: 'Facebook',
  x: 'X',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  github: 'GitHub',
  other: 'Profile',
}

const custom = (label: string, url: string): ResolvedLink => ({ label, href: url, newTab: false })

/** What the site showed before Navigation existed. Used until the global is filled in. */
const FALLBACK_HEADER: Pick<Navigation, 'headerItems' | 'headerButton'> = {
  headerItems: [
    { link: { type: 'custom', url: '/#services', label: 'What we do' }, dropdown: 'featuredServices' },
    { link: { type: 'custom', url: '/#work', label: 'Work' }, dropdown: 'none' },
    { link: { type: 'custom', url: '/#approach', label: 'How we work' }, dropdown: 'none' },
    { link: { type: 'custom', url: '/#about', label: 'About' }, dropdown: 'none' },
  ],
  headerButton: { show: true, link: { type: 'custom', url: '/#contact', label: 'Start a conversation' } },
}

const FALLBACK_FOOTER: Pick<Navigation, 'footerColumns' | 'showContact' | 'legalLinks'> = {
  footerColumns: [
    { heading: 'What we do', autoLinks: 'featuredServices', links: [] },
    {
      heading: 'Work with us',
      autoLinks: 'otherServices',
      links: [
        { link: { type: 'custom', url: '/#engage', label: 'Engagement models' } },
        { link: { type: 'custom', url: '/#faq', label: 'FAQ' } },
      ],
    },
  ],
  showContact: true,
  legalLinks: [{ link: { type: 'custom', url: '/privacy', label: 'Privacy policy' } }],
}

const serviceLink = (page: ServiceNavItem): ResolvedLink => ({
  label: page.navigationLabel,
  href: urlBuilders['service-pages'](page),
  newTab: false,
})

const links = (rows?: { link?: SiteLinkData | null }[] | null) =>
  (rows ?? []).map((row) => resolveLink(row.link)).filter((l): l is ResolvedLink => Boolean(l))

const mediaUrl = (value: unknown) =>
  typeof value === 'object' && value !== null ? ((value as Media).url ?? null) : null

export async function getChrome(): Promise<Chrome> {
  const [nav, settings, servicePages, pages] = await Promise.all([
    getNavigationGlobal(),
    getSiteSettings(),
    getServicePageNavigation().catch(() => [] as ServiceNavItem[]),
    getPublishedPages(),
  ])

  const auto = (kind?: string | null, parentHref?: string): ResolvedLink[] => {
    if (kind === 'featuredServices') return servicePages.filter((p) => p.featured !== false).map(serviceLink)
    if (kind === 'otherServices') return servicePages.filter((p) => p.featured === false).map(serviceLink)
    if (kind === 'children' && parentHref) {
      const parent = pages.find((p) => urlBuilders.pages(p) === parentHref)
      return pages
        .filter((p) => parent && (typeof p.parent === 'object' ? p.parent?.id : p.parent) === parent.id)
        .map((p) => ({ label: p.title, href: urlBuilders.pages(p), newTab: false }))
    }
    return []
  }

  const header = nav?.headerItems?.length ? nav : FALLBACK_HEADER
  const footer = nav?.footerColumns?.length ? nav : FALLBACK_FOOTER

  const items = (header.headerItems ?? []).flatMap((item) => {
    const link = resolveLink(item.link)
    if (!link) return []
    const children = item.dropdown === 'manual' ? links(item.dropdownLinks) : auto(item.dropdown, link.href)
    return [{ ...link, children }]
  })

  const social = (
    settings?.socialLinks?.length
      ? settings.socialLinks.map((s) => ({ label: PLATFORM_LABELS[s.platform] ?? s.platform, url: s.url }))
      : [
          { label: 'LinkedIn', url: SITE.sameAs[0] },
          { label: 'Instagram', url: SITE.sameAs[1] },
        ]
  ).map((s) => ({ ...custom(s.label, s.url), newTab: true }))

  return {
    header: {
      items,
      button: header.headerButton?.show ? resolveLink(header.headerButton.link) : null,
    },
    footer: {
      tagline:
        settings?.tagline || 'Strategy, operations, technology and analytics consulting for marketing leaders.',
      columns: (footer.footerColumns ?? []).map((col) => ({
        heading: col.heading,
        links: [...auto(col.autoLinks), ...links(col.links)],
      })),
      contact:
        (footer.showContact ?? true)
          ? { email: settings?.email || SITE.email, location: settings?.location || 'Grand Rapids, Michigan', social }
          : null,
      legal: links(footer.legalLinks),
    },
    siteName: settings?.siteName || SITE.name,
    logoInverse: mediaUrl(settings?.logoInverse) || '/brand/fox-logo-white.webp',
  }
}
