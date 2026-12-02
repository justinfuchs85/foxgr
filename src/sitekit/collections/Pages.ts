import type { Block, CollectionConfig } from 'payload'
import { isPayloadAdmin } from '@/access/isPayloadAdmin'
import { revalidatePageAfterChange, revalidatePageAfterDelete } from '../hooks/revalidate'

/** Top-level paths the app already owns. A page can't take these over. */
export const RESERVED_SLUGS = ['admin', 'api', 'next', 'what-we-do', 'privacy', 'llms.txt', 'llms-full.txt', 'sitemap.xml', 'robots.txt']

export type PagesOptions = {
  blocks: Block[]
  previewURL: string
}

export const pagePath = (doc: { breadcrumbs?: { url?: string | null }[] | null; slug?: string | null }) =>
  doc.breadcrumbs?.at(-1)?.url || `/${doc.slug ?? ''}`

export const createPages = ({ blocks, previewURL }: PagesOptions): CollectionConfig => ({
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'parent', '_status', 'updatedAt'],
    group: 'Website',
    description: 'Any page on the site, built from sections. Nest a page under another to give it a URL like /about/team.',
    livePreview: {
      url: ({ data }) => `${previewURL}/next/preview?path=${encodeURIComponent(pagePath(data ?? {}))}`,
    },
    preview: (doc) => `${previewURL}/next/preview?path=${encodeURIComponent(pagePath(doc ?? {}))}`,
  },
  access: {
    create: isPayloadAdmin,
    delete: isPayloadAdmin,
    update: isPayloadAdmin,
    read: ({ req }) =>
      req.user?.collection === 'admins' ? true : { _status: { equals: 'published' } },
  },
  hooks: {
    afterChange: [revalidatePageAfterChange],
    afterDelete: [revalidatePageAfterDelete],
  },
  versions: {
    drafts: {
      autosave: { interval: 800 },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'slug',
      useAsSlug: 'title',
      validate: (value: unknown, { siblingData }: { siblingData?: { parent?: unknown } }) => {
        if (!value) return 'A URL slug is required.'
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(value)))
          return 'Use lowercase letters, numbers and single dashes.'
        if (!siblingData?.parent && RESERVED_SLUGS.includes(String(value)))
          return `“${value}” is already used by the site. Pick another slug.`
        return true
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Sections',
      labels: { singular: 'Section', plural: 'Sections' },
      blocks,
      admin: {
        description: 'Add, drag to reorder, and collapse sections. Live Preview shows changes as you type.',
        initCollapsed: true,
      },
    },
  ],
})
