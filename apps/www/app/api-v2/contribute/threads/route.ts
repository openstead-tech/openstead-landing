import { NextRequest, NextResponse } from 'next/server'
import { getOpensteadIssues } from '~/data/contribute/openstead-issues'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  // Validate and parse offset - must be a valid non-negative integer
  const offsetParam = searchParams.get('offset')
  let offset = 0
  if (offsetParam !== null) {
    const parsed = parseInt(offsetParam, 10)
    if (!isNaN(parsed) && parsed >= 0) {
      offset = parsed
    }
  }

  const search = searchParams.get('search') || undefined

  try {
    const threads = await getOpensteadIssues(search, offset)
    return NextResponse.json(threads)
  } catch (error) {
    console.error('Error fetching threads:', error)
    return NextResponse.json({ error: 'Failed to fetch threads' }, { status: 500 })
  }
}
