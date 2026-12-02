import type { GlobalConfig } from 'payload'
import { isPayloadAdmin } from '@/access/isPayloadAdmin'
import { linkField } from '../fields/link'
import { NAVIGATION_TAG, revalidateTagAfterGlobalChange } from '../hooks/revalidate'

const ROW_LABEL = '@/sitekit/admin/LinkRowLabel#LinkRowLabel'

/**
 * Lists the site can fill in automatically, so menus stay current when pages are added.
 * Each site maps these to real queries in its own navigation loader.
 */
export const autoListOptions = [
  { label: 'None', value: 'none' },
  { label: 'Practice areas (featured What We Do pages)', value: 'featuredServices' },
  { label: 'Other What We Do pages', value: 'otherServices' },
  { label: 'Child pages of the linked page', value: 'children' },
]

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Navigation',
  admin: {
    group: 'Settings',
    description: 'Header menu, header button and footer links.',
  },
  access: { read: () => true, update: isPayloadAdmin },
  hooks: { afterChange: [revalidateTagAfterGlobalChange(NAVIGATION_TAG)] },
  versions: { max: 25 },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Header',
          fields: [
            {
              name: 'headerItems',
              dbName: 'nav_items',
              label: 'Menu items',
              type: 'array',
              maxRows: 8,
              admin: { initCollapsed: true, components: { RowLabel: ROW_LABEL } },
              fields: [
                linkField(),
                {
                  name: 'dropdown',
                  label: 'Dropdown',
                  type: 'select',
                  defaultValue: 'none',
                  options: [...autoListOptions, { label: 'Pick links by hand', value: 'manual' }],
                },
                {
                  name: 'dropdownLinks',
              dbName: 'nav_dd',
                  type: 'array',
                  admin: { condition: (_, s) => s?.dropdown === 'manual', initCollapsed: true, components: { RowLabel: ROW_LABEL } },
                  fields: [linkField()],
                },
              ],
            },
            {
              name: 'headerButton',
              type: 'group',
              fields: [
                { name: 'show', type: 'checkbox', defaultValue: true, label: 'Show a button in the header' },
                { ...linkField(), admin: { condition: (_, s) => Boolean(s?.show) } },
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
            {
              name: 'footerColumns',
              dbName: 'nav_cols',
              type: 'array',
              maxRows: 4,
              admin: { initCollapsed: true, components: { RowLabel: ROW_LABEL } },
              fields: [
                { name: 'heading', type: 'text', required: true },
                {
                  name: 'autoLinks',
                  label: 'Fill in automatically',
                  type: 'select',
                  defaultValue: 'none',
                  options: autoListOptions.filter((o) => o.value !== 'children'),
                },
                {
                  name: 'links',
              dbName: 'nav_col_links',
                  label: 'Extra links',
                  type: 'array',
                  admin: { initCollapsed: true, components: { RowLabel: ROW_LABEL } },
                  fields: [linkField()],
                },
              ],
            },
            {
              name: 'showContact',
              type: 'checkbox',
              defaultValue: true,
              label: 'Show a contact column (email, location and social profiles from Site Settings)',
            },
            {
              name: 'legalLinks',
              dbName: 'nav_legal',
              type: 'array',
              admin: {
                initCollapsed: true,
                description: 'Small links in the bottom bar, like the privacy policy.',
                components: { RowLabel: ROW_LABEL },
              },
              fields: [linkField()],
            },
          ],
        },
      ],
    },
  ],
}
