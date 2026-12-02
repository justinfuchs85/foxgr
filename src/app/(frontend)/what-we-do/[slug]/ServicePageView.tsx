'use client'

import { useLivePreview } from '@payloadcms/live-preview-react'
import Link from 'next/link'
import type { ServicePage } from '@/payload-types'
import type { ServiceNavItem } from '@/lib/service-pages'
import { Footer, Header } from '../../HomepageView'
import type { Chrome } from '@/lib/chrome'
import { Arrow, Container, Label, serif } from '../../ui'
import { FaqSection } from '../../FaqSection'
import { ContactForm } from '../../ContactForm'

export function ServicePageView({
  initialData,
  navigation,
  chrome,
  serverURL,
  preview,
}: {
  initialData: ServicePage
  navigation: ServiceNavItem[]
  chrome: Chrome
  serverURL: string
  preview: boolean
}) {
  // In the CMS's Live Preview pane this re-renders on every keystroke; elsewhere it's the initial data.
  const { data: service } = useLivePreview<ServicePage>({ initialData, serverURL, depth: 1 })

  // "Next" walks the practice areas; a page outside them (On-Demand, For Developers) points to the first.
  const practiceAreas = navigation.filter((item) => item.featured !== false)
  const position = practiceAreas.findIndex((item) => item.slug === service.slug)
  const nextService = practiceAreas.length
    ? practiceAreas[(position + 1) % practiceAreas.length]
    : undefined
  const showNext = nextService && nextService.slug !== service.slug

  return (
    <main className="overflow-hidden bg-[#f4efe5] text-[#0a2939]">
      {preview && (
        <p className="relative z-[60] bg-[#ff7657] px-5 py-2 text-center text-sm font-bold text-[#0a2939]">
          Previewing draft content.{' '}
          <a className="underline" href={`/next/exit-preview?path=/what-we-do/${service.slug}`}>
            Exit preview
          </a>
        </p>
      )}
      <Header chrome={chrome} />

      {/* Hero */}
      <section data-track-location="hero" className="relative overflow-hidden bg-[#0a2939] pt-24 text-white">
        <div
          aria-hidden="true"
          className="absolute -right-32 -bottom-40 hidden size-[26rem] bg-[#ff7657]/90 xl:block"
        />
        <Container className="relative pt-20 pb-28 md:pt-28 md:pb-32">
          <p className="mb-8 text-[13px] text-white/60">
            <Link className="hover:text-white" href="/#services">
              What we do
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span className="text-white/85">{service.navigationLabel}</span>
          </p>
          <Label inverse>{service.eyebrow}</Label>
          <h1 className={`max-w-3xl ${serif} text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.04em]`}>
            {service.title}
          </h1>
          <p className="mt-10 max-w-[620px] text-lg leading-[1.6] text-white/80 md:text-xl">{service.heroSummary}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              className="inline-flex min-h-11 items-center bg-white px-7 py-4 font-bold text-[#0a2939] transition hover:bg-[#ff7657]"
              href="#contact"
            >
              Start a conversation
            </a>
            <a
              className="font-medium text-white underline underline-offset-[6px] transition hover:text-[#ff8b70]"
              href="#capabilities"
            >
              See how we help
            </a>
          </div>
        </Container>
      </section>

      {/* The challenge */}
      <section className="py-24 md:py-32">
        <Container className="flex flex-wrap items-start gap-x-16 gap-y-10">
          <div className="min-w-0 flex-[1_1_440px]">
            <Label>The challenge</Label>
            <h2 className={`${serif} text-5xl leading-none md:text-[56px]`}>{service.problem.heading}</h2>
          </div>
          <p className="min-w-0 flex-[1_1_400px] text-lg leading-[1.7] text-[#31505e] md:pt-[52px]">
            {service.problem.body}
          </p>
        </Container>
      </section>

      {/* How we can help */}
      {!!service.capabilities?.length && (
        <section id="capabilities" className="border-t border-[#0a2939]/10 bg-white py-24 md:py-32">
          <Container>
            <Label>How we can help</Label>
            <h2 className={`mb-14 max-w-3xl ${serif} text-5xl leading-[1.02] md:text-[56px]`}>
              Where the work focuses.
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {service.capabilities.map((capability) => (
                <article
                  className="flex flex-col gap-4 border border-[#0a2939]/15 p-8 md:p-10"
                  key={capability.id ?? capability.title}
                >
                  <h3 className="font-serif text-[30px] leading-[1.05] font-semibold">{capability.title}</h3>
                  <p className="text-base leading-[1.6] text-[#49636e]">{capability.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* How we work */}
      <section className="bg-[#0a2939] py-24 text-white md:py-32">
        <Container>
          <Label inverse>How we work</Label>
          <h2 className={`max-w-3xl ${serif} text-5xl leading-[1.02] md:text-[56px]`}>{service.approach.heading}</h2>
          <p className="mt-5 max-w-[620px] text-lg leading-[1.65] text-white/75">{service.approach.body}</p>
          {!!service.approach.steps?.length && (
            <ol className="mt-16 flex flex-wrap gap-8">
              {service.approach.steps.map((step, index) => (
                <li
                  className="flex min-w-0 flex-[1_1_220px] flex-col gap-3 border-t-2 border-[#ff7657] pt-6"
                  key={step.id ?? step.title}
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

      {/* What changes */}
      {!!service.outcomes?.length && (
        <section className="py-24 md:py-32">
          <Container className="flex flex-wrap items-start gap-x-16 gap-y-10">
            <div className="min-w-0 flex-[1_1_360px]">
              <Label>What changes</Label>
              <h2 className={`${serif} text-5xl leading-[1.02] md:text-[56px]`}>What you’re left with.</h2>
            </div>
            <ul className="grid min-w-0 flex-[1_1_480px] gap-x-8 sm:grid-cols-2">
              {service.outcomes.map((outcome) => (
                <li
                  className="flex gap-4 border-t border-[#0a2939]/20 py-6 text-lg leading-[1.5]"
                  key={outcome.id ?? outcome.text}
                >
                  <span aria-hidden="true" className="mt-2.5 block h-0.5 w-4 shrink-0 bg-[#ff7657]" />
                  {outcome.text}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* FAQ */}
      <FaqSection heading="Questions we hear often." items={service.faqs ?? []} />

      {/* CTA */}
      <section id="contact" className="relative overflow-hidden bg-[#0a2939] py-24 text-white md:py-32">
        <div aria-hidden="true" className="drift drift-down absolute -top-60 -left-36 size-72 bg-[#ff7657]/90 md:size-[20rem]" />
        <Container className="relative grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <Label inverse>Start a conversation</Label>
            <h2 className={`${serif} text-6xl leading-[0.92] tracking-[-0.04em] md:text-8xl`}>{service.cta.heading}</h2>
            <p className="mt-8 max-w-[520px] text-lg leading-[1.65] text-white/75 md:text-[19px]">{service.cta.body}</p>
          </div>
          <ContactForm
            defaultTopic={service.navigationLabel}
            submitLabel={service.cta.buttonLabel}
            topics={navigation.map((item) => item.navigationLabel)}
          />
        </Container>
      </section>

      {showNext && (
        <Link
          className="group block bg-white transition hover:bg-[#f8f5ee]"
          data-track-location="next_practice"
          href={`/what-we-do/${nextService.slug}`}
        >
          <Container className="flex items-center justify-between gap-8 py-12">
            <div>
              <p className="text-[13px] font-bold tracking-[0.18em] text-[#49636e] uppercase">Next practice area</p>
              <p className={`mt-3 ${serif} text-4xl md:text-5xl`}>{nextService.navigationLabel}</p>
            </div>
            <span className="grid size-14 shrink-0 place-items-center border border-[#0a2939]/25 transition group-hover:bg-[#ff7657]">
              <Arrow className="size-6 transition group-hover:translate-x-1" />
            </span>
          </Container>
        </Link>
      )}

      <Footer chrome={chrome} />
    </main>
  )

}
