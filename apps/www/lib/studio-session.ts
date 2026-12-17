'use client'

import { useEffect, useState } from 'react'

type StudioSession = { authenticated: boolean | null; email: string | null }

export function useStudioSession(): StudioSession {
  const [session, setSession] = useState<StudioSession>({ authenticated: null, email: null })

  useEffect(() => {
    let active = true
    const refresh = async () => {
      try {
        const response = await fetch('https://app.openstead.tech/identity/session', {
          credentials: 'include',
          cache: 'no-store',
        })
        if (!response.ok) throw new Error('Studio session unavailable')
        const data = await response.json()
        if (active) {
          setSession({
            authenticated: data.authenticated === true,
            email: typeof data.email === 'string' ? data.email : null,
          })
        }
      } catch {
        if (active) setSession({ authenticated: null, email: null })
      }
    }
    void refresh()
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      active = false
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])

  return session
}
