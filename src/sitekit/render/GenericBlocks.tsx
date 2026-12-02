'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type {
  ButtonBannerBlock,
  ColumnsBlock,
  EmbedBlock,
  Media,
  MediaBlock,
  RichTextBlock,
  SpacerBlock,
} from '@/payload-types'
import { isExternal, resolveLink, type ResolvedLink } from '../lib/links'

/*
 * Generic sections, styled only through the sk-* classes and --sk-* variables in the site's
 * stylesheet. A new client site re-themes them by changing those variables, not this file.
 */

type Style = { background?: string | null; spacing?: string | null; anchor?: string | null }

const Section = ({ style, className = '', children }: { style: Style; className?: string; children: React.ReactNode }) => (
  <section
    className={`sk-section sk-bg-${style.background ?? 'light'} sk-space-${style.spacing ?? 'standard'} ${className}`}
    id={style.anchor || undefined}
  >
    {children}
  </section>
)

const SmartLink = ({ link, className }: { link: ResolvedLink; className?: string }) =>
  isExternal(link.href) || link.newTab ? (
    <a className={className} href={link.href} rel={link.newTab ? 'noopener noreferrer' : undefined} target={link.newTab ? '_blank' : undefined}>
      {link.label}
    </a>
  ) : (
    <Link className={className} href={link.href}>
      {link.label}
    </Link>
  )

export function RichTextSection({ block }: { block: RichTextBlock }) {
  return (
    <Section style={block}>
      <div className={`sk-container sk-prose ${block.width === 'wide' ? 'sk-wide' : 'sk-readable'}`}>
        <RichText data={block.content} />
      </div>
    </Section>
  )
}

export function MediaSection({ block }: { block: MediaBlock }) {
  const media = typeof block.media === 'object' ? (block.media as Media) : null
  if (!media?.url) return null
  const full = block.size === 'full'
  return (
    <Section style={block} className={full ? 'sk-full-bleed' : ''}>
      <figure className={full ? '' : 'sk-container'}>
        <Image
          alt={media.alt ?? ''}
          className="sk-media"
          height={media.height ?? 900}
          sizes={full ? '100vw' : '(min-width: 1200px) 1136px, 100vw'}
          src={media.url}
          width={media.width ?? 1600}
        />
        {block.caption && <figcaption className="sk-caption">{block.caption}</figcaption>}
      </figure>
    </Section>
  )
}

export function ColumnsSection({ block }: { block: ColumnsBlock }) {
  const count = block.columns?.length ?? 0
  return (
    <Section style={block}>
      <div className="sk-container">
        {block.heading && <h2 className="sk-heading">{block.heading}</h2>}
        <div className={`sk-columns sk-cols-${count}`}>
          {block.columns?.map((col, i) => {
            const link = col.hasLink ? resolveLink(col.link) : null
            return (
              <div className="sk-column" key={col.id ?? i}>
                {col.heading && <h3 className="sk-subheading">{col.heading}</h3>}
                {col.content && (
                  <div className="sk-prose">
                    <RichText data={col.content} />
                  </div>
                )}
                {link && <SmartLink className="sk-text-link" link={link} />}
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

export function ButtonBannerSection({ block }: { block: ButtonBannerBlock }) {
  const buttons = (block.buttons ?? []).map((b) => resolveLink(b.link)).filter((l): l is ResolvedLink => Boolean(l))
  return (
    <Section style={block}>
      <div className="sk-container sk-banner">
        <div>
          <h2 className="sk-heading">{block.heading}</h2>
          {block.body && <p className="sk-lede">{block.body}</p>}
        </div>
        {!!buttons.length && (
          <div className="sk-buttons">
            {buttons.map((link, i) => (
              <SmartLink className={i === 0 ? 'sk-button' : 'sk-button sk-button-secondary'} key={link.href} link={link} />
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}

/** Puts pasted HTML on the page and re-creates its <script> tags so they actually run. */
export function EmbedSection({ block }: { block: EmbedBlock }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = ref.current
    if (!host) return
    host.innerHTML = block.code
    host.querySelectorAll('script').forEach((old) => {
      const script = document.createElement('script')
      for (const attr of Array.from(old.attributes)) script.setAttribute(attr.name, attr.value)
      script.text = old.text
      old.replaceWith(script)
    })
  }, [block.code])
  return (
    <Section style={block}>
      <div className={`sk-container sk-embed ${block.maxWidth === 'wide' ? 'sk-wide' : 'sk-readable'}`} ref={ref} />
    </Section>
  )
}

export function SpacerSection({ block }: { block: SpacerBlock }) {
  return <div aria-hidden="true" className={`sk-bg-${block.background ?? 'light'} sk-spacer-${block.size ?? 'md'}`} />
}

type GenericBlock = RichTextBlock | MediaBlock | ColumnsBlock | ButtonBannerBlock | EmbedBlock | SpacerBlock

/** Renders a generic block, or returns undefined so the site can render its own. */
export function renderGenericBlock(block: { blockType: string }): React.ReactNode | undefined {
  const b = block as GenericBlock
  switch (b.blockType) {
    case 'richText':
      return <RichTextSection block={b} />
    case 'mediaBlock':
      return <MediaSection block={b} />
    case 'columns':
      return <ColumnsSection block={b} />
    case 'buttonBanner':
      return <ButtonBannerSection block={b} />
    case 'embed':
      return <EmbedSection block={b} />
    case 'spacer':
      return <SpacerSection block={b} />
    default:
      return undefined
  }
}
