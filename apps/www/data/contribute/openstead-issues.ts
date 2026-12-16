import type { ThreadRow } from '~/types/contribute'

type GitHubIssue = {
  id: number
  title: string
  html_url: string
  body: string | null
  created_at: string
  comments: number
  user: { login: string } | null
  labels: Array<{ name: string }>
}

export async function getOpensteadIssues(search?: string, offset = 0): Promise<ThreadRow[]> {
  const query = ['org:opensteadhq', 'is:issue', 'is:open', search?.trim() ?? '']
    .filter(Boolean)
    .join(' ')
  const params = new URLSearchParams({ q: query, per_page: '100', page: String(Math.floor(offset / 100) + 1) })
  const response = await fetch(`https://api.github.com/search/issues?${params}`, {
    headers: { Accept: 'application/vnd.github+json' },
    next: { revalidate: 300 },
  })
  if (!response.ok) throw new Error('Openstead GitHub issues are unavailable')
  const result = (await response.json()) as { items: GitHubIssue[] }
  return result.items.map((issue) => ({
    id: String(issue.id),
    title: issue.title,
    conversation: issue.body ?? '',
    user: issue.user?.login ?? 'Openstead',
    channel: 'github',
    channelDisplayName: 'GitHub',
    tags: issue.labels.map((label) => label.name),
    product_areas: issue.labels.map((label) => label.name),
    stack: [],
    posted: new Date(issue.created_at).toLocaleDateString('en-US'),
    source: 'github',
    external_activity_url: issue.html_url,
    category: null,
    sub_category: null,
    summary: issue.body,
    thread_key: null,
    message_count: issue.comments + 1,
    similar_solved_threads: null,
  }))
}
