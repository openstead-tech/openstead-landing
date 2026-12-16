import { afterEach, describe, expect, it, vi } from 'vitest'

import { getCareerCount } from './careerCount.mjs'

describe('getCareerCount', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('returns zero without an Openstead Ashby board', async () => {
    vi.stubEnv('OPENSTEAD_ASHBY_JOB_BOARD', '')
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)

    await expect(getCareerCount()).resolves.toBe(0)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('counts roles listed on the configured board', async () => {
    vi.stubEnv('OPENSTEAD_ASHBY_JOB_BOARD', 'openstead-team')
    const fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ jobs: [{ title: 'Engineer' }, { title: 'Designer' }] }),
    })
    vi.stubGlobal('fetch', fetch)

    await expect(getCareerCount()).resolves.toBe(2)
    expect(fetch).toHaveBeenCalledWith(
      'https://api.ashbyhq.com/posting-api/job-board/openstead-team'
    )
  })

  it('surfaces failed or malformed board responses', async () => {
    vi.stubEnv('OPENSTEAD_ASHBY_JOB_BOARD', 'openstead-team')
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce({ ok: false, status: 404, statusText: 'Not Found' })
        .mockResolvedValueOnce({ ok: true, json: async () => ({}) })
    )

    await expect(getCareerCount()).rejects.toThrow('404 Not Found')
    await expect(getCareerCount()).rejects.toThrow('did not include a jobs array')
  })
})
