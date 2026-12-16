import { describe, expect, it } from 'vitest'

import { config, proxy } from './proxy.landing'

describe('landing proxy', () => {
  it('passes page requests through without redirecting or rewriting', () => {
    const response = proxy()

    expect(response.status).toBe(200)
    expect(response.headers.get('x-middleware-rewrite')).toBeNull()
    expect(response.headers.get('location')).toBeNull()
  })

  it('excludes Next.js assets from the matcher', () => {
    expect(config.matcher).toEqual([
      '/((?!_next/static|_next/image|_next/data|favicon.ico|__nextjs).*)',
    ])
  })
})
