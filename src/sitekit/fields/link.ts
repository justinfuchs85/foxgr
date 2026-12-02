import type { Field, GroupField } from 'payload'

/** Collections a link can point at. Each one needs a matching resolver in sitekit/lib/links.ts. */
export const linkableCollections = ['pages', 'service-pages'] as const

type LinkOptions = {
  name?: string
  label?: string | false
  /** Hide the label input (e.g. when the surrounding UI already supplies text). */
  disableLabel?: boolean
  required?: boolean
}

/**
 * Webflow-style link picker: choose a page in the CMS (stays correct when its URL changes),
 * or type any URL, anchor (#contact) or mailto:.
 */
export const linkField = ({
  name = 'link',
  label,
  disableLabel = false,
  required = true,
}: LinkOptions = {}): GroupField => {
  const fields: Field[] = [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'radio',
          defaultValue: 'reference',
          admin: { layout: 'horizontal', width: '50%' },
          options: [
            { label: 'Page on this site', value: 'reference' },
            { label: 'Custom URL', value: 'custom' },
          ],
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Open in a new tab',
          admin: { width: '50%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'reference',
          type: 'relationship',
          relationTo: [...linkableCollections],
          required,
          maxDepth: 1,
          admin: { condition: (_, s) => s?.type === 'reference', width: '50%' },
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          required,
          admin: {
            condition: (_, s) => s?.type === 'custom',
            width: '50%',
            placeholder: 'https://…, /path, #section or mailto:',
          },
        },
        ...(disableLabel
          ? []
          : [
              {
                name: 'label',
                type: 'text',
                required,
                admin: { width: '50%' },
              } satisfies Field,
            ]),
      ],
    },
  ]

  return {
    name,
    type: 'group',
    label: label ?? false,
    admin: { hideGutter: true },
    fields,
  }
}
