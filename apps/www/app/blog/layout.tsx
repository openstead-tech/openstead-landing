import BlogLayoutShell from './BlogLayoutShell'
import type PostTypes from '@/types/post'

export default async function BlogLayout({ children }: { children: React.ReactNode }) {
  // Fetched once in the (persistent) layout so the featured hero survives
  // navigation between blog routes and can animate its height on change.
  const featuredPost: PostTypes | null = null
  const secondaryPosts: PostTypes[] = []

  return (
    <BlogLayoutShell featuredPost={featuredPost} secondaryPosts={secondaryPosts}>
      {children}
    </BlogLayoutShell>
  )
}
