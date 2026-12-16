import { getOpensteadIssues } from '~/data/contribute/openstead-issues'
import { Admonition } from 'ui-patterns/Admonition'

import { UnansweredThreadsTable } from './UnansweredThreadsTable'

export async function UnansweredThreads({
  product_area,
  channel,
  stack,
  search,
}: {
  product_area?: string | string[]
  channel?: string
  stack?: string | string[]
  search?: string
}) {
  try {
    const threads = await getOpensteadIssues(search)
    const channelCounts = { all: threads.length, discord: 0, reddit: 0, github: threads.length }
    const allProductAreas: string[] = []
    const allStacks: string[] = []

    return (
      <UnansweredThreadsTable
        threads={threads}
        channelCounts={channelCounts}
        allProductAreas={allProductAreas}
        allStacks={allStacks}
      />
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return (
      <Admonition
        type="destructive"
        title="Error loading threads"
        description={errorMessage}
        className="max-w-md mx-auto"
      />
    )
  }
}
