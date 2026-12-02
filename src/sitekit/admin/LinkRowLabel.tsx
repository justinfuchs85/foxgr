'use client'

import { useRowLabel } from '@payloadcms/ui'

/** Shows a link's own text on collapsed array rows ("Work", "About") instead of "Item 03". */
export function LinkRowLabel() {
  const { data, rowNumber } = useRowLabel<{ link?: { label?: string }; heading?: string }>()
  const text = data?.link?.label || data?.heading
  return <span>{text || `Link ${String((rowNumber ?? 0) + 1).padStart(2, '0')}`}</span>
}
