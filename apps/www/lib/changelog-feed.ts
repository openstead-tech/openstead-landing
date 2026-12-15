import { getChangelogEntries } from './changelog-repo'

export async function getChangelogFeedItems() {
  const entries = await getChangelogEntries()
  return entries.map((entry) => ({
    slug: entry.slug,
    title: entry.frontmatter.title,
    sortDate: entry.sortDate,
    affectedProducts: entry.frontmatter.affected_products ?? [],
  }))
}
