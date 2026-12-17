'use client'

import Link from 'next/link'
import { Button } from 'ui'
import { useStudioSession } from '@/lib/studio-session'


export function CTASection() {
  const { authenticated } = useStudioSession()

  return (
    <div className="relative overflow-hidden py-32">
      <div className="relative z-20 flex flex-col items-center text-center gap-6">
        <h2 className="h2">
          <span className="text-foreground-lighter">Your next project</span>
          <span className="text-foreground block sm:inline"> starts here.</span>
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="primary" asChild size="medium">
            <a
              href={authenticated ? 'https://app.openstead.tech/organizations' : 'https://app.openstead.tech/sign-up'}
            >
              {authenticated ? 'Open Dashboard' : 'Start your project'}
            </a>
          </Button>
          <Button asChild size="medium">
            <Link
              href="mailto:hello@openstead.tech?subject=Openstead%20demo"
            >
              Request a demo
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
