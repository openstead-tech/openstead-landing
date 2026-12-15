import type { GetServerSideProps } from 'next'

import tags from '~/data/changelog-product-tags.json'
import { getChangelogFeedItems } from '@/lib/changelog-feed'
import { generateChangelogTagRssXml, labelToFileSlug } from '@/lib/changelog-rss.mjs'

export const getServerSideProps: GetServerSideProps = async ({ params, res }) => {
  const rawSlug = params?.slug
  if (!Array.isArray(rawSlug) || rawSlug.length !== 1 || !rawSlug[0].endsWith('.xml')) {
    return { notFound: true }
  }
  const slug = rawSlug[0].slice(0, -4)
  const tag = tags.find(({ label }) => labelToFileSlug(label) === slug)
  if (!tag) return { notFound: true }

  const items = await getChangelogFeedItems()
  res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=300')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(generateChangelogTagRssXml(items, { displayLabel: tag.label }).trim())
  return { props: {} }
}

export default function ChangelogTagRss() {
  return null
}
