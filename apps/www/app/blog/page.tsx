import type { Metadata } from 'next'
import { cookies } from 'next/headers'

import { BLOG_VIEW_COOKIE, isBlogView, type BlogView } from './blog-view'
import BlogClient from './BlogClient'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { canonicalAlternates } from '@/lib/canonical'
import { breadcrumbListSchema, serializeJsonLd } from '@/lib/json-ld'

export const metadata: Metadata = {
  alternates: {
    ...canonicalAlternates('/blog'),
    types: {
      'application/rss+xml': [
        { url: 'https://openstead.tech/rss.xml', title: 'RSS feed for the Openstead blog' },
      ],
    },
  },
  title: 'Openstead Blog',
  description: 'News and updates from Openstead.',
  openGraph: {
    title: 'Openstead Blog',
    description: 'News and updates from Openstead.',
    url: 'https://openstead.tech/blog',
    images: [{ url: 'https://openstead.tech/brand-assets/openstead-mark.svg' }],
  },
}

const INITIAL_POSTS_LIMIT = 25

export default async function BlogPage() {
  const allPosts: [] = []

  // The featured post + secondary spotlights are derived from the head of this
  // list inside BlogClient; chrome (nav, footer, container) comes from the blog
  // route's layout.tsx.
  const initialPosts = allPosts.slice(0, INITIAL_POSTS_LIMIT)

  // Render the list/grid view from a cookie so it matches the user's choice on
  // first paint (avoids the localStorage hydration flicker).
  const cookieStore = await cookies()
  const cookieView = cookieStore.get(BLOG_VIEW_COOKIE)?.value
  const initialView: BlogView = isBlogView(cookieView) ? cookieView : 'list'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbListSchema(breadcrumbs.blogIndex)),
        }}
      />
      <BlogClient
        initialBlogs={initialPosts}
        totalPosts={allPosts.length}
        initialView={initialView}
      />
    </>
  )
}
