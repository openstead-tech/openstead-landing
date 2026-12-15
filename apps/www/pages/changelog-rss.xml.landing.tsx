import type { GetServerSideProps } from 'next'

import { getChangelogFeedItems } from '@/lib/changelog-feed'
import { generateChangelogRssXml } from '@/lib/changelog-rss.mjs'

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const items = await getChangelogFeedItems()
  res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8')
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=300')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(generateChangelogRssXml(items).trim())
  return { props: {} }
}

export default function ChangelogRss() {
  return null
}
