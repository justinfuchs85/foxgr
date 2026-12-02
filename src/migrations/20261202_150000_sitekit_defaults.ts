import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { SITE } from '@/lib/site'

/**
 * Fills the new Site Settings and Navigation globals with what the site already shows, so
 * the switch to CMS-managed chrome changes nothing visible. Each global is only written
 * while it's still empty; anything already edited in the CMS is left alone.
 */
const custom = (label: string, url: string) => ({ link: { type: 'custom' as const, url, label } })

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const settings = await payload.findGlobal({ slug: 'site-settings', req, depth: 0, overrideAccess: true })
  if (!settings.siteName) {
    await payload.updateGlobal({
      slug: 'site-settings',
      req,
      overrideAccess: true,
      data: {
        siteName: SITE.name,
        tagline: 'Strategy, operations, technology and analytics consulting for marketing leaders.',
        email: SITE.email,
        location: 'Grand Rapids, Michigan',
        socialLinks: [
          { platform: 'linkedin', url: SITE.sameAs[0] },
          { platform: 'instagram', url: SITE.sameAs[1] },
        ],
        titleTemplate: `%s | ${SITE.name}`,
        defaultTitle: SITE.defaultTitle,
        defaultDescription: SITE.description,
        allowIndexing: true,
        gtmId: 'GTM-T2HW8Z',
      },
    })
  }

  const nav = await payload.findGlobal({ slug: 'navigation', req, depth: 0, overrideAccess: true })
  if (!nav.headerItems?.length && !nav.footerColumns?.length) {
    await payload.updateGlobal({
      slug: 'navigation',
      req,
      overrideAccess: true,
      data: {
        headerItems: [
          { ...custom('What we do', '/#services'), dropdown: 'featuredServices' },
          { ...custom('Work', '/#work'), dropdown: 'none' },
          { ...custom('How we work', '/#approach'), dropdown: 'none' },
          { ...custom('About', '/#about'), dropdown: 'none' },
        ],
        headerButton: { show: true, ...custom('Start a conversation', '/#contact') },
        footerColumns: [
          { heading: 'What we do', autoLinks: 'featuredServices', links: [] },
          {
            heading: 'Work with us',
            autoLinks: 'otherServices',
            links: [custom('Engagement models', '/#engage'), custom('FAQ', '/#faq')],
          },
        ],
        showContact: true,
        legalLinks: [custom('Privacy policy', '/privacy')],
      },
    })
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Content only; the schema migration's down removes the tables.
}
