'use client'

import { useLivePreview } from '@payloadcms/live-preview-react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type {
  About,
  Engagements,
  Approach,
  CaseStudies,
  Cta,
  Hero,
  ImageBreak,
  Insights,
  Intro,
  Media,
  Services,
  Testimonial,
  Testimonial1,
} from '@/payload-types'
import type { HomepageContent } from '@/lib/homepage-content'
import type { Chrome } from '@/lib/chrome'
import type { ResolvedLink } from '@/sitekit/lib/links'
import { AnimatedStats } from './AnimatedStats'
import { FaqSection } from './FaqSection'
import { ContactForm } from './ContactForm'
import { CookieSettingsButton } from './ConsentBanner'
import { Arrow, Container, Label, serif } from './ui'

const spacingClasses = {
  compact: 'py-16 md:py-20',
  standard: 'py-24 md:py-32',
  generous: 'py-32 md:py-44',
}

const spacing = (value?: 'compact' | 'standard' | 'generous' | null) =>
  spacingClasses[value ?? 'standard']

const isMedia = (value: number | string | Media | null | undefined): value is Media =>
  typeof value === 'object' && value !== null

const isTestimonial = (
  value: number | string | Testimonial | null | undefined,
): value is Testimonial => typeof value === 'object' && value !== null

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))

/**
 * Sticky header: transparent over the hero, hides while reading down the page, and comes
 * back (solid, condensed) the moment you scroll up. Stays put while a menu is open.
 */
function useHeaderState() {
  const [state, setState] = useState<'top' | 'shown' | 'hidden'>('top')
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      // Keep it visible while a menu is open or a keyboard user is tabbing through it.
      const active = document.activeElement
      const menuOpen =
        !!document.querySelector('.site-header details[open]') ||
        (!!active?.closest('.site-header') && active.matches(':focus-visible'))
      if (y < 80) setState('top')
      else if (menuOpen || y < last - 4) setState('shown')
      else if (y > last + 4) setState('hidden')
      last = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])
  return state
}

/** Opens in a new tab only when the editor asked for it. */
const tabProps = (link: ResolvedLink) =>
  link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}

export function Header({ chrome }: { chrome: Chrome }) {
  const state = useHeaderState()
  const { items, button } = chrome.header
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b text-white" data-state={state}>
      <div className="site-header-bar mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 md:px-8">
        <Link className="site-header-logo relative shrink-0" href="/" aria-label={`${chrome.siteName} home`}>
          <Image alt={chrome.siteName} className="object-contain" fill priority sizes="64px" src={chrome.logoInverse} />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {items.map((item) =>
            item.children.length ? (
              <div className="group relative" key={item.href + item.label}>
                <Link className="nav-link flex items-center gap-2" href={item.href} {...tabProps(item)}>
                  {item.label}
                  <span aria-hidden="true" className="text-[10px] transition group-hover:rotate-180">
                    ↓
                  </span>
                </Link>
                <div className="invisible absolute top-full left-0 w-80 translate-y-2 border border-white/20 bg-[#071d29] p-3 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      className="block border-b border-white/10 px-3 py-3 text-sm text-white/75 transition last:border-b-0 hover:bg-white/5 hover:text-white"
                      href={child.href}
                      key={child.href}
                      {...tabProps(child)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link className="nav-link" href={item.href} key={item.href + item.label} {...tabProps(item)}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {button && (
          <Link
            className="hidden min-h-11 items-center gap-3 bg-[#ff7657] px-6 py-3 text-sm font-bold text-[#0a2939] transition hover:bg-white md:flex"
            href={button.href}
            {...tabProps(button)}
          >
            {button.label}
          </Link>
        )}

        <details className="group relative lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            Menu
            <span className="grid gap-1">
              <span className="block h-px w-5 bg-white" />
              <span className="block h-px w-5 bg-white" />
            </span>
          </summary>
          <nav className="absolute top-12 right-0 grid w-64 gap-1 border border-white/20 bg-[#0a2939] p-3 shadow-2xl">
            {items.map((item) =>
              item.children.length ? (
                <details className="border-b border-white/10" key={item.href + item.label}>
                  <summary className="cursor-pointer list-none px-4 py-3 text-sm [&::-webkit-details-marker]:hidden">
                    {item.label}
                  </summary>
                  <div className="grid border-t border-white/10 pl-3">
                    {item.children.map((child) => (
                      <Link
                        className="border-l border-white/10 px-4 py-2.5 text-xs text-white/70 hover:border-[#ff7657] hover:text-white"
                        href={child.href}
                        key={child.href}
                        {...tabProps(child)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  className="border-l border-transparent px-4 py-3 text-sm hover:border-[#ff7657] hover:bg-white/10"
                  href={item.href}
                  key={item.href + item.label}
                  {...tabProps(item)}
                >
                  {item.label}
                </Link>
              ),
            )}
            {button && (
              <Link
                className="border-l border-transparent px-4 py-3 text-sm hover:border-[#ff7657] hover:bg-white/10"
                href={button.href}
                {...tabProps(button)}
              >
                {button.label}
              </Link>
            )}
          </nav>
        </details>
      </div>
    </header>
  )
}

function HeroSection({ block }: { block: Hero }) {
  return (
    <section data-track-location="hero" className="relative overflow-hidden bg-[#0a2939] pt-24 text-white">
      <div
        aria-hidden="true"
        className="hero-square drift absolute -right-32 -bottom-40 hidden size-72 bg-[#ff7657]/90 md:block md:size-[26rem]"
      />
      <Container className="relative pt-24 pb-32 md:pt-32 md:pb-40">
        {block.eyebrow && (
          <p className="hero-fade mb-8 text-[13px] font-bold tracking-[0.18em] text-[#ff8b70] uppercase">
            {block.eyebrow}
          </p>
        )}
        <h1 className={`max-w-4xl ${serif} text-[clamp(3.6rem,9vw,7rem)] leading-[0.9] tracking-[-0.04em]`}>
          <span className="hero-line">
            <span>{block.heading}</span>
          </span>{' '}
          <span className="hero-line mt-3 text-[#ff7657] italic" style={{ '--i': 1 } as React.CSSProperties}>
            <span>{block.accent}</span>
          </span>
        </h1>
        <p className="hero-fade mt-12 max-w-[620px] text-lg leading-[1.6] text-white/80 md:text-xl" style={{ '--i': 2 } as React.CSSProperties}>
          {block.body}
        </p>
        <div className="hero-fade mt-10 flex flex-wrap items-center gap-6" style={{ '--i': 3 } as React.CSSProperties}>
          <Link
            className="inline-flex min-h-11 items-center bg-white px-7 py-4 font-bold text-[#0a2939] transition hover:-translate-y-0.5 hover:bg-[#ff7657]"
            href="/#contact"
          >
            Start a conversation
          </Link>
          <Link
            className="font-medium text-white underline underline-offset-[6px] transition hover:text-[#ff8b70]"
            href={block.buttonHref}
          >
            {block.buttonLabel}
          </Link>
        </div>
      </Container>
    </section>
  )
}

function IntroSection({ block }: { block: Intro }) {
  return (
    <section className={spacing(block.spacing)}>
      <Container className="flex flex-wrap items-start gap-x-16 gap-y-10">
        <div className="min-w-0 flex-[1_1_440px]" data-reveal>
          <Label>{block.label}</Label>
          <h2 className={`${serif} text-5xl leading-none md:text-[64px]`}>{block.heading}</h2>
        </div>
        {!!block.columns?.length && (
          <div
            className="flex min-w-0 flex-[1_1_400px] flex-col gap-5 text-lg leading-[1.7] text-[#31505e] md:pt-[52px]"
            data-reveal
            style={{ '--i': 1 } as React.CSSProperties}
          >
            {block.columns.map((column, index) => (
              <p key={column.id ?? index}>{column.body}</p>
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}

function ServicesSection({ block, content }: { block: Services; content: HomepageContent }) {
  const cards = content.servicePages.filter((card) => card.featured !== false)
  if (!cards.length) return null

  return (
    <section id="services" className={`border-t border-[#0a2939]/10 bg-white ${spacing(block.spacing)}`}>
      <Container>
        <div data-reveal>
          <Label>{block.label}</Label>
          <h2 className={`mb-14 max-w-3xl ${serif} text-5xl leading-[1.02] md:text-[56px]`}>{block.heading}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {cards.map((card, index) => (
            <Link
              className="service-card group flex min-h-[300px] flex-col gap-4 border border-[#0a2939]/15 p-8 transition hover:border-[#0a2939]/40 hover:bg-[#f8f5ee] md:p-10"
              data-reveal
              href={`/what-we-do/${card.slug}`}
              key={card.slug}
              style={{ '--i': index % 2 } as React.CSSProperties}
            >
              <span className="font-serif text-[28px] text-[#b74730]">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="font-serif text-[34px] leading-[1.05] font-semibold">{card.navigationLabel}</h3>
              <p className="text-base leading-[1.6] text-[#49636e]">{card.heroSummary}</p>
              {!!card.capabilities?.length && (
                <ul className="flex flex-grow flex-wrap content-start gap-2 pt-2">
                  {card.capabilities.slice(0, 4).map((capability) => (
                    <li
                      className="border border-[#0a2939]/15 px-3 py-1.5 text-xs text-[#31505e]"
                      key={capability.id ?? capability.title}
                    >
                      {capability.title}
                    </li>
                  ))}
                </ul>
              )}
              <span className="flex items-center gap-2 pt-2 text-sm font-bold text-[#b74730]">
                Explore {card.navigationLabel.toLowerCase()}{' '}
                <Arrow className="size-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}

function CaseStudiesSection({ block, content }: { block: CaseStudies; content: HomepageContent }) {
  const studies = content.caseStudies.slice(0, block.limit ?? 2)
  if (!studies.length) return null

  return (
    <section id="work" className="pt-24 md:pt-32">
      <Container>
        <div data-reveal>
          <Label>{block.label}</Label>
          <h2 className={`max-w-3xl ${serif} text-5xl leading-[1.02] md:text-[56px]`}>{block.heading}</h2>
          {block.body && <p className="mt-6 max-w-2xl text-lg leading-[1.65] text-[#49636e]">{block.body}</p>}
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {studies.map((study, index) => (
            <article
              className="group flex flex-col gap-5"
              data-reveal
              key={study.id}
              style={{ '--i': index } as React.CSSProperties}
            >
              {isMedia(study.artifact) && study.artifact.url ? (
                <div className="relative h-[300px] overflow-hidden bg-[#dce8e3]">
                  <Image
                    alt={study.artifact.alt}
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    src={study.artifact.url}
                  />
                </div>
              ) : (
                <div className="flex h-[300px] flex-col justify-end bg-[#dce8e3] p-8">
                  <p className="font-serif text-7xl leading-none">{study.metric.value}</p>
                  <p className="mt-2 text-xs tracking-[0.12em] text-[#31505e] uppercase">{study.metric.label}</p>
                </div>
              )}
              <p className="text-[13px] font-bold tracking-[0.14em] text-[#49636e] uppercase">{study.client}</p>
              <h3 className="font-serif text-4xl leading-[1.05] font-semibold">{study.title}</h3>
              <p className="text-[17px] leading-[1.65] text-[#31505e]">{study.result}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function TestimonialSection({ block }: { block: Testimonial1 }) {
  const testimonial = isTestimonial(block.testimonial) ? block.testimonial : null
  if (!testimonial) return null

  return (
    <section className="pt-16 pb-24 md:pt-[72px] md:pb-32">
      <Container>
        <figure data-reveal className={`flex flex-col gap-6 px-8 py-12 md:px-16 md:py-14 ${block.theme === 'blue' ? 'bg-[#dce8e3]' : 'bg-[#ff7657]'}`}>
          <blockquote className={`${serif} text-3xl leading-[1.12] tracking-[-0.02em] md:text-[44px]`}>
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="text-sm font-bold tracking-[0.1em] uppercase">
            {testimonial.attribution}, {testimonial.role}
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}

function ApproachSection({ block }: { block: Approach }) {
  return (
    <section id="approach" className={`bg-[#0a2939] text-white ${spacing(block.spacing)}`}>
      <Container>
        <div data-reveal>
          <Label inverse>{block.label}</Label>
          <h2 className={`max-w-3xl ${serif} text-5xl leading-[1.02] md:text-[56px]`}>{block.heading}</h2>
          {block.body && <p className="mt-5 max-w-[620px] text-lg leading-[1.65] text-white/75">{block.body}</p>}
        </div>
        {!!block.steps?.length && (
          <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {block.steps.map((step, index) => (
              <li
                className="step flex flex-col gap-3 pt-6"
                data-reveal
                key={step.id ?? step.title}
                style={{ '--i': index } as React.CSSProperties}
              >
                <span className="font-serif text-[28px] text-[#ff8b70]">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-[15px] leading-[1.6] text-white/75">{step.body}</p>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </section>
  )
}

function AboutSection({ block }: { block: About }) {
  const image = isMedia(block.image) ? block.image : null
  const src = image?.url ?? '/brand/fox-consultant.webp'
  // A portrait upload is a headshot: fill the frame. Anything else (the Fox) sits on the mint panel.
  const isPhoto = !!image?.width && !!image?.height && image.height > image.width

  return (
    <section id="about" className={spacing(block.spacing)}>
      <Container className="flex flex-wrap items-start gap-x-16 gap-y-10">
        <figure className="min-w-0 flex-[0_1_340px]" data-reveal>
          {isPhoto ? (
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#dce8e3]">
              <Image
                alt={image?.alt || 'Justin Fuchs'}
                className="object-cover object-top"
                fill
                sizes="(min-width: 768px) 340px, 100vw"
                src={src}
              />
            </div>
          ) : (
            <div className="relative flex h-[340px] items-end justify-center bg-[#dce8e3]">
              <div className="relative h-[267px] w-[300px]">
                <Image
                  alt={image?.alt ?? 'The Fox Consultant illustration'}
                  className="object-contain object-bottom"
                  fill
                  sizes="300px"
                  src={src}
                />
              </div>
            </div>
          )}
          {block.personName && (
            <figcaption className="mt-4 border-t border-[#0a2939]/20 pt-4">
              <p className="font-bold">{block.personName}</p>
              {block.personTitle && <p className="text-sm text-[#49636e]">{block.personTitle}, Fox Consulting Group</p>}
              {block.linkedinUrl && (
                <a className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#b74730] underline underline-offset-4" href={block.linkedinUrl}>
                  LinkedIn
                </a>
              )}
            </figcaption>
          )}
        </figure>
        <div className="min-w-0 flex-[1_1_480px]" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <Label>{block.label}</Label>
          <h2 className={`mb-6 ${serif} text-[44px] leading-[1.04] md:text-[52px]`}>{block.heading}</h2>
          <p className="mb-10 max-w-[560px] text-lg leading-[1.7] whitespace-pre-line text-[#31505e]">{block.body}</p>
          {!!block.stats?.length && <AnimatedStats stats={block.stats} tone="light" />}
        </div>
      </Container>
    </section>
  )
}

function EngagementsSection({ block }: { block: Engagements }) {
  if (!block.offers?.length) return null

  return (
    <section id="engage" className={`border-t border-[#0a2939]/10 bg-white ${spacing(block.spacing)}`}>
      <Container>
        <div data-reveal>
          <Label>{block.label}</Label>
          <h2 className={`max-w-3xl ${serif} text-5xl leading-[1.02] md:text-[56px]`}>{block.heading}</h2>
          {block.body && <p className="mt-5 max-w-[620px] text-lg leading-[1.65] text-[#49636e]">{block.body}</p>}
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {block.offers.map((offer, index) => (
            <article
              data-reveal
              data-track-offer={offer.name}
              style={{ '--i': index } as React.CSSProperties}
              className={`offer-card flex flex-col gap-4 p-8 ${
                offer.highlight ? 'bg-[#0a2939] text-white' : 'border border-[#0a2939]/15'
              }`}
              key={offer.id ?? offer.name}
            >
              {offer.highlight && (
                <p className="text-xs font-bold tracking-[0.14em] text-[#ff8b70] uppercase">Most engagements start here</p>
              )}
              <h3 className="font-serif text-[32px] leading-[1.05] font-semibold">{offer.name}</h3>
              {(offer.duration || offer.pricing) && (
                <p className={`text-sm font-bold ${offer.highlight ? 'text-white/80' : 'text-[#31505e]'}`}>
                  {[offer.duration, offer.pricing].filter(Boolean).join(' · ')}
                </p>
              )}
              <p className={`flex-grow text-base leading-[1.6] ${offer.highlight ? 'text-white/75' : 'text-[#49636e]'}`}>
                {offer.description}
              </p>
              {offer.linkLabel && offer.linkHref && (
                <Link
                  className={`group flex min-h-11 items-center gap-2 text-sm font-bold ${
                    offer.highlight ? 'text-[#ff7657]' : 'text-[#b74730]'
                  }`}
                  href={offer.linkHref}
                >
                  {offer.linkLabel} <Arrow className="size-4 transition group-hover:translate-x-1" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function CtaSection({ block, content }: { block: Cta; content: HomepageContent }) {
  return (
    <section id="contact" className={`relative overflow-hidden bg-[#0a2939] text-white ${spacing(block.spacing)}`}>
      <div aria-hidden="true" className="drift drift-down absolute -top-60 -left-36 size-72 bg-[#ff7657]/90 md:size-[20rem]" />
      <Container className="relative grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div data-reveal>
          {block.label && <Label inverse>{block.label}</Label>}
          <h2 className={`${serif} text-6xl leading-[0.92] tracking-[-0.04em] md:text-8xl`}>{block.heading}</h2>
          <p className="mt-8 max-w-[520px] text-lg leading-[1.65] text-white/75 md:text-[19px]">{block.body}</p>
        </div>
        <div data-reveal style={{ '--i': 1 } as React.CSSProperties}>
          <ContactForm
            submitLabel="Start the conversation"
            topics={content.servicePages.map((page) => page.navigationLabel)}
          />
        </div>
      </Container>
    </section>
  )
}

// Still available in the Homepage Builder, though the redesigned page doesn't use them.
function ImageBreakSection({ block }: { block: ImageBreak }) {
  const media = isMedia(block.image) ? block.image : null
  if (!media?.url) return null
  return (
    <section className="relative h-[22rem] overflow-hidden md:h-[30rem]">
      <Image alt={media.alt} className="object-cover" fill sizes="100vw" src={media.url} />
      {block.overlay !== 'none' && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#071d29]/60 via-transparent to-transparent" />
      )}
      <Container className="absolute inset-0 flex items-center text-white">
        <div>
          <Label inverse>{block.label}</Label>
          <p className={`max-w-lg ${serif} text-4xl leading-none md:text-6xl`}>{block.heading}</p>
        </div>
      </Container>
    </section>
  )
}

function InsightsSection({ block, content }: { block: Insights; content: HomepageContent }) {
  const insights = content.insights.slice(0, block.limit ?? 3)
  if (!insights.length) return null
  return (
    <section className={`bg-[#f8f5ee] ${spacing(block.spacing)}`}>
      <Container>
        <Label>{block.label}</Label>
        <h2 className={`mb-12 ${serif} text-5xl md:text-[56px]`}>{block.heading}</h2>
        <div className="divide-y divide-[#0a2939]/15 border-y border-[#0a2939]/15">
          {insights.map((insight) => (
            <article className="grid gap-4 py-8 md:grid-cols-[0.4fr_1.2fr_1fr]" key={insight.id}>
              <p className="text-xs font-bold tracking-[0.12em] text-[#49636e] uppercase">
                <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time> · {insight.readingTime}
              </p>
              <h3 className="font-serif text-3xl leading-[1.05]">{insight.title}</h3>
              <p className="text-sm leading-6 text-[#49636e]">{insight.excerpt}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function Footer({ chrome }: { chrome: Chrome }) {
  const { tagline, columns, contact, legal } = chrome.footer
  const heading = 'mb-4 text-xs font-bold tracking-[0.16em] text-white/45 uppercase'
  const link = 'block py-1.5 transition hover:text-white'
  return (
    <footer className="bg-[#071d29] text-sm text-white/70">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link className="relative block h-14 w-14" href="/" aria-label={`${chrome.siteName} home`}>
            <Image alt={chrome.siteName} className="object-contain" fill sizes="56px" src={chrome.logoInverse} />
          </Link>
          <p className="mt-5 max-w-[260px] leading-[1.6]">{tagline}</p>
        </div>
        {columns.map((column) => (
          <nav aria-label={column.heading} key={column.heading}>
            <p className={heading}>{column.heading}</p>
            {column.links.map((item) => (
              <Link className={link} href={item.href} key={item.href + item.label} {...tabProps(item)}>
                {item.label}
              </Link>
            ))}
          </nav>
        ))}
        {contact && (
          <div>
            <p className={heading}>Contact</p>
            {contact.email && (
              <a className={link} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            )}
            {contact.location && <p className="py-1.5">{contact.location}</p>}
            {contact.social.map((item) => (
              <a className={link} href={item.href} key={item.href} rel="noopener noreferrer" target="_blank">
                {item.label}
              </a>
            ))}
          </div>
        )}
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {chrome.siteName}
          </p>
          <div className="flex gap-6">
            {legal.map((item) => (
              <Link className="transition hover:text-white" href={item.href} key={item.href} {...tabProps(item)}>
                {item.label}
              </Link>
            ))}
            <CookieSettingsButton className="cursor-pointer transition hover:text-white" />
            <a
              className="transition hover:text-white"
              data-built-with="payload"
              href="https://payloadcms.com"
              rel="noopener"
              target="_blank"
            >
              Built with Payload
            </a>
          </div>
        </Container>
      </div>
    </footer>
  )
}

type SectionBlock = NonNullable<HomepageContent['homepage']['sections']>[number]

/** Renders one of Fox's branded sections. Shared by the homepage and the page builder. */
export function HomepageSection({ block, content }: { block: SectionBlock; content: HomepageContent }) {
  switch (block.blockType) {
    case 'hero':
      return <HeroSection block={block} />
    case 'intro':
      return <IntroSection block={block} />
    case 'services':
      return <ServicesSection block={block} content={content} />
    case 'caseStudies':
      return <CaseStudiesSection block={block} content={content} />
    case 'testimonial':
      return <TestimonialSection block={block} />
    case 'approach':
      return <ApproachSection block={block} />
    case 'about':
      return <AboutSection block={block} />
    case 'engagements':
      return <EngagementsSection block={block} />
    case 'faq':
      return (
        <FaqSection className={spacing(block.spacing)} heading={block.heading} items={block.faqs ?? []} label={block.label} />
      )
    case 'cta':
      return <CtaSection block={block} content={content} />
    case 'imageBreak':
      return <ImageBreakSection block={block} />
    case 'insights':
      return <InsightsSection block={block} content={content} />
    default:
      return null
  }
}

export function HomepageView({
  initialContent,
  chrome,
  serverURL,
}: {
  initialContent: HomepageContent
  chrome: Chrome
  serverURL: string
}) {
  const { data: homepage } = useLivePreview({
    initialData: initialContent.homepage,
    serverURL,
    depth: 2,
  })

  return (
    <main className="overflow-hidden bg-[#f4efe5] text-[#0a2939]">
      <Header chrome={chrome} />
      {homepage.sections?.length ? (
        homepage.sections.map((block, index) => (
          <HomepageSection block={block} content={initialContent} key={block.id ?? `${block.blockType}-${index}`} />
        ))
      ) : (
        <section className="min-h-screen bg-[#0a2939] pt-48 text-white">
          <Container>
            <Label inverse>Homepage Builder</Label>
            <h1 className="font-serif text-5xl">
              Add your first section in Payload, or run <code>pnpm seed</code>.
            </h1>
          </Container>
        </section>
      )}
      <Footer chrome={chrome} />
    </main>
  )
}
