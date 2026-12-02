import type { Block, Field } from 'payload'
import { linkField } from '../fields/link'

/** Layout controls every generic section shares. Kept to a few safe choices, so pages stay on-brand. */
export const sectionStyle = (): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'background',
        type: 'select',
        defaultValue: 'light',
        admin: { width: '50%' },
        options: [
          { label: 'Light', value: 'light' },
          { label: 'Warm', value: 'warm' },
          { label: 'Dark', value: 'dark' },
        ],
      },
      {
        name: 'spacing',
        type: 'select',
        defaultValue: 'standard',
        admin: { width: '50%' },
        options: [
          { label: 'Compact', value: 'compact' },
          { label: 'Standard', value: 'standard' },
          { label: 'Generous', value: 'generous' },
        ],
      },
    ],
  },
  {
    name: 'anchor',
    type: 'text',
    admin: {
      description: 'Optional ID so links like /page#pricing can jump here. Letters, numbers and dashes.',
    },
    validate: (value: unknown) =>
      !value || /^[a-z0-9-]+$/i.test(String(value)) || 'Use letters, numbers and dashes only.',
  },
]

export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: 'Text', plural: 'Text' },
  fields: [
    { name: 'content', type: 'richText', required: true },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'readable',
      options: [
        { label: 'Readable (best for long text)', value: 'readable' },
        { label: 'Wide', value: 'wide' },
      ],
    },
    ...sectionStyle(),
  ],
}

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [
    { name: 'media', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', type: 'text' },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'contained',
      options: [
        { label: 'Contained', value: 'contained' },
        { label: 'Full width', value: 'full' },
      ],
    },
    ...sectionStyle(),
  ],
}

export const ColumnsBlock: Block = {
  slug: 'columns',
  interfaceName: 'ColumnsBlock',
  labels: { singular: 'Columns', plural: 'Columns' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'columns',
      type: 'array',
      minRows: 2,
      maxRows: 4,
      required: true,
      admin: {
        description: 'Two to four columns, side by side on desktop and stacked on phones.',
        components: { RowLabel: '@/sitekit/admin/LinkRowLabel#LinkRowLabel' },
      },
      fields: [
        { name: 'heading', type: 'text' },
        { name: 'content', type: 'richText' },
        {
          name: 'hasLink',
          type: 'checkbox',
          label: 'Add a link',
        },
        { ...linkField({ required: false }), admin: { condition: (_, s) => Boolean(s?.hasLink) } },
      ],
    },
    ...sectionStyle(),
  ],
}

export const ButtonBannerBlock: Block = {
  slug: 'buttonBanner',
  interfaceName: 'ButtonBannerBlock',
  labels: { singular: 'Button banner', plural: 'Button banners' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    {
      name: 'buttons',
      type: 'array',
      maxRows: 2,
      admin: { components: { RowLabel: '@/sitekit/admin/LinkRowLabel#LinkRowLabel' } },
      fields: [linkField()],
    },
    ...sectionStyle(),
  ],
}

export const EmbedBlock: Block = {
  slug: 'embed',
  interfaceName: 'EmbedBlock',
  labels: { singular: 'Embed code', plural: 'Embed codes' },
  fields: [
    {
      name: 'code',
      type: 'code',
      required: true,
      admin: {
        language: 'html',
        description:
          'Paste HTML from a video, map, form or calendar tool. Scripts run for every visitor, so prefer adding tracking tags in Google Tag Manager.',
      },
    },
    {
      name: 'maxWidth',
      type: 'select',
      defaultValue: 'readable',
      options: [
        { label: 'Readable', value: 'readable' },
        { label: 'Wide', value: 'wide' },
      ],
    },
    ...sectionStyle(),
  ],
}

export const SpacerBlock: Block = {
  slug: 'spacer',
  interfaceName: 'SpacerBlock',
  labels: { singular: 'Spacer', plural: 'Spacers' },
  fields: [
    {
      name: 'size',
      type: 'select',
      defaultValue: 'md',
      options: [
        { label: 'Small', value: 'sm' },
        { label: 'Medium', value: 'md' },
        { label: 'Large', value: 'lg' },
      ],
    },
    {
      name: 'background',
      type: 'select',
      defaultValue: 'light',
      options: [
        { label: 'Light', value: 'light' },
        { label: 'Warm', value: 'warm' },
        { label: 'Dark', value: 'dark' },
      ],
    },
  ],
}

/** Building blocks every site gets. Sites add their own branded blocks next to these. */
export const genericBlocks: Block[] = [
  RichTextBlock,
  MediaBlock,
  ColumnsBlock,
  ButtonBannerBlock,
  EmbedBlock,
  SpacerBlock,
]
