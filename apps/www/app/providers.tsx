'use client'

import { ThemeProvider } from 'common'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { TooltipProvider } from 'ui'
import { Toaster } from './toaster'

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NuqsAdapter>
      <ThemeProvider>
        <TooltipProvider delayDuration={0}>
          <Toaster />
          {children}
        </TooltipProvider>
      </ThemeProvider>
    </NuqsAdapter>
  )
}

export default Providers
