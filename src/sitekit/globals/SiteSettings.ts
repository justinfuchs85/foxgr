import type { GlobalConfig } from 'payload'
import { isPayloadAdmin } from '@/access/isPayloadAdmin'
import { SITE_SETTINGS_TAG, revalidateTagAfterGlobalChange } from '../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: {
    group: 'Settings',
    description: 'Site-wide identity, search defaults and custom code. Changes go live on save.',
  },
  access: { read: () => true, update: isPayloadAdmin },
  hooks: { afterChange: [revalidateTagAfterGlobalChange(SITE_SETTINGS_TAG)] },
  versions: { max: 25 },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            { name: 'siteName', type: 'text', required: true },
            {
              name: 'tagline',
              type: 'textarea',
              admin: { description: 'One sentence about the business, used in the footer.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'logo', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
                {
                  name: 'logoInverse',
                  label: 'Logo on dark backgrounds',
                  type: 'upload',
                  relationTo: 'media',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'email', type: 'email', admin: { width: '50%' } },
                { name: 'location', type: 'text', admin: { width: '50%', placeholder: 'City, State' } },
              ],
            },
            {
              name: 'socialLinks',
              dbName: 'settings_social',
              type: 'array',
              labels: { singular: 'Profile', plural: 'Social profiles' },
              admin: { initCollapsed: true },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      admin: { width: '35%' },
                      options: ['LinkedIn', 'Instagram', 'Facebook', 'X', 'YouTube', 'TikTok', 'GitHub', 'Other'].map(
                        (label) => ({ label, value: label.toLowerCase() }),
                      ),
                    },
                    { name: 'url', type: 'text', required: true, admin: { width: '65%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'SEO defaults',
          description: 'Used whenever a page leaves its own search and sharing fields blank.',
          fields: [
            {
              name: 'titleTemplate',
              type: 'text',
              defaultValue: '%s | Site Name',
              admin: { description: '%s is replaced with the page title.' },
            },
            { name: 'defaultTitle', type: 'text', admin: { description: 'Browser and search title for the homepage.' } },
            { name: 'defaultDescription', type: 'textarea', maxLength: 200 },
            {
              name: 'defaultShareImage',
              type: 'upload',
              relationTo: 'media',
              admin: { description: '1200 × 630 works best for LinkedIn, Slack and iMessage previews.' },
            },
            {
              name: 'allowIndexing',
              type: 'checkbox',
              defaultValue: true,
              label: 'Let search engines index this site',
              admin: {
                description:
                  'Turn off for a staging or not-yet-launched site. Preview deployments are never indexed either way.',
              },
            },
          ],
        },
        {
          label: 'Custom code',
          description:
            'Code here runs on every page for every visitor, before consent. Put tracking tags in Google Tag Manager instead, where consent rules apply.',
          fields: [
            {
              name: 'gtmId',
              label: 'Google Tag Manager container ID',
              type: 'text',
              admin: { placeholder: 'GTM-XXXXXXX' },
              validate: (value: unknown) =>
                !value || /^GTM-[A-Z0-9]+$/.test(String(value)) || 'Container IDs look like GTM-ABC1234.',
            },
            { name: 'headCode', label: 'Inside <head>', type: 'code', admin: { language: 'html' } },
            { name: 'bodyEndCode', label: 'Before </body>', type: 'code', admin: { language: 'html' } },
          ],
        },
      ],
    },
  ],
}
