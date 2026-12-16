export async function getCareerCount() {
  const board = process.env.OPENSTEAD_ASHBY_JOB_BOARD?.trim()
  if (!board) {
    return 0
  }

  const response = await fetch(
    `https://api.ashbyhq.com/posting-api/job-board/${encodeURIComponent(board)}`
  )
  if (!response.ok) {
    throw new Error(`Ashby job-board request failed: ${response.status} ${response.statusText}`)
  }

  const jobData = await response.json()
  if (!Array.isArray(jobData.jobs)) {
    throw new Error('Ashby job-board response did not include a jobs array')
  }

  return jobData.jobs.length
}
