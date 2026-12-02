import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import type { Media } from '@/payload-types'
import { PageView } from './PageView'
import { getChrome } from '@/lib/chrome'
import { getHomepageContent } from '@/lib/homepage-content'
import { pageMetadata } from '@/lib/site'
import { findRedirect, getPageByPath, getPageDraft, getPublishedPages } from '@/sitekit/lib/data'
import { urlBuilders } from '@/sitekit/lib/links'
import { genericBlocks } from '@/sitekit/blocks'
import type { HomepageContent } from '@/lib/homepage-content'

const GENERIC_BLOCK_TYPES = new Set(genericBlocks.map((b) => b.slug))
const EMPTY_CONTENT = {
  homepage: { id: 0, sections: [] },
  services: [],
  caseStudies: [],
  insights: [],
  testimonials: [],
  servicePages: [],
} as unknown as HomepageContent

type Props = { params: Promise<{ slug: string[] }> }

export const revalidate = 3600

const toPath = (slug: string[]) => `/${slug.map(decodeURIComponent).join('/')}`

export async function generateStaticParams() {
  const pages = await getPublishedPages()
  return pages.map((p) => ({ slug: urlBuilders.pages(p).split('/').filter(Boolean) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPageByPath(toPath((await params).slug))
  if (!page) return {}
  const title = page.meta?.title || page.title
  const description = page.meta?.description || ''
  const path = urlBuilders.pages(page)
  const base = pageMetadata({ title, description, path })
  const image = typeof page.meta?.image === 'object' ? (page.meta.image as Media | null) : null
  return {
    title: { absolute: title },
    ...base,
    alternates: { ...base.alternates, canonical: page.meta?.canonical || path },
    ...(image?.url && {
      openGraph: { ...base.openGraph, images: [{ url: image.url, width: image.width ?? 1200, height: image.height ?? 630 }] },
      twitter: { ...base.twitter, images: [image.url] },
    }),
    ...(page.meta?.noIndex && { robots: { index: false, follow: true } }),
  }
}

export default async function CmsPage({ params }: Props) {
  const path = toPath((await params).slug)
  // Draft mode is only switched on by /next/preview after a CMS sign-in check.
  const { isEnabled: preview } = await draftMode()
  const page = preview ? await getPageDraft(path) : await getPageByPath(path)

  if (!page) {
    const match = await findRedirect(path)
    if (match) (match.permanent ? permanentRedirect : redirect)(match.to)
    notFound()
  }

  // Fox's branded sections need the services, case studies and so on. Pages built only from
  // generic sections skip that query and keep it out of the browser payload.
  const needsBrandContent = (page.layout ?? []).some((b) => !GENERIC_BLOCK_TYPES.has(b.blockType))
  const [chrome, content] = await Promise.all([
    getChrome(),
    needsBrandContent || preview ? getHomepageContent() : Promise.resolve(EMPTY_CONTENT),
  ])
  return (
    <PageView
      chrome={chrome}
      content={content}
      initialData={page}
      preview={preview}
      serverURL={process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'}
    />
  )
}
