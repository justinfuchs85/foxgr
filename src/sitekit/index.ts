import type { Block, CollectionSlug, Config, Field, GlobalSlug, Plugin } from 'payload'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { genericBlocks } from './blocks'
import { createPages } from './collections/Pages'
import { Navigation } from './globals/Navigation'
import { SiteSettings } from './globals/SiteSettings'
import { isPayloadAdmin } from '@/access/isPayloadAdmin'
import { revalidateRedirects, revalidateRedirectsAfterDelete } from './hooks/revalidate'

export type SiteKitOptions = {
  /** The site's own branded sections, offered in the page builder next to the generic ones. */
  blocks?: Block[]
  /** Public URL of the site, for Preview and Live Preview. */
  previewURL: string
  /** Existing collections and globals that should get the SEO panel. Pages always get it. */
  seo?: { collections?: CollectionSlug[]; globals?: GlobalSlug[] }
  /** Existing collections a redirect can point at. Pages are always included. */
  redirectTargets?: CollectionSlug[]
  /** URL builder for nested pages. Defaults to /parent/child. */
  pathPrefix?: string
}

/** Extra SEO controls next to the plugin's title, description and image. */
const seoExtras: Field[] = [
  {
    name: 'canonical',
    label: 'Canonical URL',
    type: 'text',
    admin: {
      description: 'Only if this page duplicates another one. Leave blank to use this page’s own URL.',
    },
  },
  {
    name: 'noIndex',
    label: 'Hide this page from search engines',
    type: 'checkbox',
    admin: { description: 'Adds noindex and leaves it out of the sitemap.' },
  },
]

/**
 * The reusable CMS layer: pages with a section builder, nested URLs, SEO on everything,
 * redirects, site settings, navigation and scheduled publishing. Drop it into any
 * Payload config; the site supplies its branded blocks and front-end components.
 */
export function siteKit(options: SiteKitOptions): Plugin {
  const { blocks = [], previewURL } = options
  const Pages = createPages({ blocks: [...genericBlocks, ...blocks], previewURL })

  return async (incoming: Config): Promise<Config> => {
    let config: Config = {
      ...incoming,
      collections: [...(incoming.collections ?? []), Pages],
      globals: [...(incoming.globals ?? []), SiteSettings, Navigation],
      jobs: {
        ...incoming.jobs,
        access: {
          ...incoming.jobs?.access,
          // Signed-in admins, or the scheduler calling /api/payload-jobs/run with the cron secret.
          run: ({ req }) => {
            if (req.user?.collection === 'admins') return true
            const secret = process.env.CRON_SECRET
            return Boolean(secret) && req.headers.get('authorization') === `Bearer ${secret}`
          },
        },
      },
    }

    config = await redirectsPlugin({
      collections: ['pages', ...(options.redirectTargets ?? [])],
      overrides: {
        admin: {
          group: 'Settings',
          description:
            'Send an old URL to a new one. Use 301 for permanent moves (most cases) so search engines carry rankings over.',
          defaultColumns: ['from', 'to', 'type', 'updatedAt'],
        },
        access: { read: () => true, create: isPayloadAdmin, update: isPayloadAdmin, delete: isPayloadAdmin },
        hooks: {
          afterChange: [revalidateRedirects],
          afterDelete: [revalidateRedirectsAfterDelete],
        },
      },
      redirectTypes: ['301', '302'],
    })(config)

    config = await nestedDocsPlugin({
      collections: ['pages'],
      generateLabel: (_, doc) => String(doc.title ?? ''),
      generateURL: (docs) => `${options.pathPrefix ?? ''}/${docs.map((d) => d.slug).join('/')}`,
    })(config)

    // Breadcrumbs are bookkeeping for URLs; editors pick a Parent, so keep the crumbs out of sight
    // and put Parent next to the slug.
    const pages = config.collections?.find((c) => c.slug === 'pages')
    for (const field of pages?.fields ?? []) {
      if (!('name' in field)) continue
      if (field.name === 'breadcrumbs') field.admin = { ...field.admin, hidden: true }
      if (field.name === 'parent')
        field.admin = {
          ...field.admin,
          position: 'sidebar',
          description: 'Nest this page under another to put it at /parent/this-page.',
        }
    }

    config = await seoPlugin({
      collections: ['pages', ...(options.seo?.collections ?? [])],
      globals: options.seo?.globals ?? [],
      uploadsCollection: 'media',
      tabbedUI: false,
      fields: ({ defaultFields }) => [...defaultFields, ...seoExtras],
      generateTitle: ({ doc }) => String((doc as { title?: string })?.title ?? ''),
      generateURL: ({ doc }) => {
        const d = doc as { breadcrumbs?: { url?: string }[]; slug?: string }
        return `${previewURL}${d?.breadcrumbs?.at(-1)?.url ?? `/${d?.slug ?? ''}`}`
      },
    })(config)

    return config
  }
}

export { genericBlocks }
