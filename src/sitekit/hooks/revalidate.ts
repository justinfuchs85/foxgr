import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'
import { safeRevalidate } from '@/hooks/revalidateHomepage'

export const PAGES_TAG = 'sitekit-pages'
export const SITE_SETTINGS_TAG = 'sitekit-site-settings'
export const NAVIGATION_TAG = 'sitekit-navigation'
export const REDIRECTS_TAG = 'sitekit-redirects'

// Pages are looked up by path, and a parent's slug change moves every child, so one tag covers them all.
export const revalidatePageAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  safeRevalidate(PAGES_TAG)
  // Links to pages live in the header and footer.
  safeRevalidate(NAVIGATION_TAG)
  return doc
}

export const revalidatePageAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  safeRevalidate(PAGES_TAG)
  safeRevalidate(NAVIGATION_TAG)
  return doc
}

export const revalidateTagAfterGlobalChange =
  (tag: string): GlobalAfterChangeHook =>
  ({ doc }) => {
    safeRevalidate(tag)
    return doc
  }

export const revalidateRedirects: CollectionAfterChangeHook = ({ doc }) => {
  safeRevalidate(REDIRECTS_TAG)
  return doc
}

export const revalidateRedirectsAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  safeRevalidate(REDIRECTS_TAG)
  return doc
}
