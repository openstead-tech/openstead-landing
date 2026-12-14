'use client'

import Link from 'next/link'
import { Button } from 'ui'


export function CTASection() {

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
              href="https://v3.dashboard.openstead.tech/register"
            >
              Start your project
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
