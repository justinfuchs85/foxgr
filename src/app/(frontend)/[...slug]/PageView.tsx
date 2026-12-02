'use client'

import Link from 'next/link'
import { useLivePreview } from '@payloadcms/live-preview-react'
import type { Page } from '@/payload-types'
import type { Chrome } from '@/lib/chrome'
import type { HomepageContent } from '@/lib/homepage-content'
import { renderGenericBlock } from '@/sitekit/render/GenericBlocks'
import { Footer, Header, HomepageSection } from '../HomepageView'

type Block = NonNullable<Page['layout']>[number]
type BrandedBlock = Parameters<typeof HomepageSection>[0]['block']

export function PageView({
  initialData,
  chrome,
  content,
  preview,
  serverURL,
}: {
  initialData: Page
  chrome: Chrome
  content: HomepageContent
  preview: boolean
  serverURL: string
}) {
  const { data: page } = useLivePreview<Page>({ initialData, serverURL, depth: 2 })
  const layout: Block[] = page.layout ?? []
  const path = page.breadcrumbs?.at(-1)?.url ?? `/${page.slug}`
  // A page that opens with a hero owns its own top. Otherwise give it a title band, so the
  // transparent header always sits on a dark background.
  const hasHero = layout[0]?.blockType === 'hero'
  const crumbs = (page.breadcrumbs ?? []).slice(0, -1)

  return (
    <main className="overflow-hidden bg-[#f4efe5] text-[#0a2939]">
      {preview && (
        <p className="sk-preview-bar">
          Previewing draft content. <a href={`/next/exit-preview?path=${encodeURIComponent(path)}`}>Exit preview</a>
        </p>
      )}
      <Header chrome={chrome} />
      {!hasHero && (
        <section className="sk-bg-dark">
          <div className="sk-container sk-page-title">
            {!!crumbs.length && (
              <nav aria-label="Breadcrumb" className="sk-breadcrumbs">
                <Link href="/">Home</Link>
                {crumbs.map((c) => (
                  <span className="contents" key={c.url ?? c.label}>
                    <span aria-hidden="true">/</span>
                    <Link href={c.url ?? '/'}>{c.label}</Link>
                  </span>
                ))}
              </nav>
            )}
            <h1>{page.title}</h1>
          </div>
        </section>
      )}
      {layout.map((block, index) => {
        const key = block.id ?? `${block.blockType}-${index}`
        const generic = renderGenericBlock(block)
        if (generic !== undefined) return <div key={key}>{generic}</div>
        return <HomepageSection block={block as BrandedBlock} content={content} key={key} />
      })}
      <Footer chrome={chrome} />
    </main>
  )
}
