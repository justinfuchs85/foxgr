import React from 'react'
import type { Metadata } from 'next'
import Script from 'next/script'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import { SmoothScroll } from './SmoothScroll'
import { ConsentBanner } from './ConsentBanner'
import { Reveal } from './Reveal'
import { consentDefaultScript } from '@/lib/consent'
import { getConsentSettings } from '@/lib/consent-settings'
import { Tracking } from './Tracking'
import { SITE } from '@/lib/site'
import { getSiteSettings } from '@/sitekit/lib/data'
import type { Media } from '@/payload-types'
import './styles.css'

const sans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['500', '600'],
})

// Google Tag Manager: the container in Site Settings wins, then NEXT_PUBLIC_GTM_ID (e.g. a test
// container), then Fox's own. GA4 and other tags are managed inside GTM; the direct GA4 tag
// below is only a fallback when no container is set, so the two never double-count.
const GTM_PATTERN = /^GTM-[A-Z0-9]+$/
const resolveGtmId = (fromSettings?: string | null) => {
  const candidate = fromSettings || process.env.NEXT_PUBLIC_GTM_ID || 'GTM-T2HW8Z'
  return GTM_PATTERN.test(candidate) ? candidate : null
}

// Preview and branch deployments are never indexed, whatever the CMS says.
const isProductionDeploy = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production'

/** Runs a snippet's HTML in <head>, re-creating <script> tags so they execute. */
const headInjector = (html: string) =>
  `(function(h){var t=document.createElement('template');t.innerHTML=h;Array.prototype.forEach.call(t.content.childNodes,function(n){if(n.nodeName==='SCRIPT'){var s=document.createElement('script');Array.prototype.forEach.call(n.attributes,function(a){s.setAttribute(a.name,a.value)});s.text=n.textContent;document.head.appendChild(s)}else{document.head.appendChild(n.cloneNode(true))}})})(${JSON.stringify(html).replace(/</g, '\\u003c')})`

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const name = settings?.siteName || SITE.name
  const defaultTitle = settings?.defaultTitle || SITE.defaultTitle
  const description = settings?.defaultDescription || SITE.description
  const template = settings?.titleTemplate?.includes('%s') ? settings.titleTemplate : `%s | ${name}`
  const shareImage = typeof settings?.defaultShareImage === 'object' ? (settings.defaultShareImage as Media | null) : null
  const image = shareImage?.url
    ? { url: shareImage.url, width: shareImage.width ?? 1200, height: shareImage.height ?? 630, alt: name }
    : { url: '/brand/og-default.png', width: 1200, height: 630, alt: name }
  const indexable = isProductionDeploy && settings?.allowIndexing !== false

  return {
    metadataBase: new URL(SITE.url),
    title: { default: defaultTitle, template },
    description,
    applicationName: name,
    // Standard platform marker read by tech detectors. No version number on purpose.
    generator: 'Payload CMS',
    authors: [{ name: SITE.founder.name }],
    creator: name,
    publisher: name,
    formatDetection: { email: false, telephone: false, address: false },
    openGraph: { type: 'website', siteName: name, locale: 'en_US', title: defaultTitle, description, images: [image] },
    twitter: { card: 'summary_large_image', title: defaultTitle, description, images: [image.url] },
    robots: indexable
      ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
        }
      : { index: false, follow: false },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [consent, settings] = await Promise.all([getConsentSettings(), getSiteSettings()])
  const gtmId = resolveGtmId(settings?.gtmId)
  const gaId = gtmId ? null : process.env.NEXT_PUBLIC_GA_ID
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint, so reveal animations can
            start hidden without hiding content from no-JS visitors. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Consent defaults must be set before Google Tag Manager loads. */}
        <script dangerouslySetInnerHTML={{ __html: consentDefaultScript(consent.config) }} />
        {gtmId && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtmId)});`}
          </Script>
        )}
        {settings?.headCode && <script dangerouslySetInnerHTML={{ __html: headInjector(settings.headCode) }} />}
      </head>
      <body
        className={`${sans.variable} ${serif.variable} min-h-screen bg-white text-zinc-950 antialiased`}
      >
        {gtmId && (
          <noscript>
            <iframe
              height="0"
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager"
              width="0"
            />
          </noscript>
        )}
        <SmoothScroll />
        <Tracking />
        <Reveal />
        <ConsentBanner config={consent.config} copy={consent.copy} />
        <a className="skip-link" href="#root">
          Skip to content
        </a>
        <div id="root" tabIndex={-1}>
          {children}
        </div>
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`}
            </Script>
          </>
        )}
        {settings?.bodyEndCode && (
          <div dangerouslySetInnerHTML={{ __html: settings.bodyEndCode }} suppressHydrationWarning />
        )}
      </body>
    </html>
  )
}
