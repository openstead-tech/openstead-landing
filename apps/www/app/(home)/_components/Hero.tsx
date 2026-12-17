'use client'

import Link from 'next/link'
import { Button } from 'ui'

import SectionContainer from '@/components/Layouts/SectionContainer'
import { useStudioSession } from '@/lib/studio-session'

export function Hero() {
  const { authenticated } = useStudioSession()
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/images/home/halftone-great-wall.webp')] bg-cover bg-center opacity-45 dark:opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/35"
      />
      <SectionContainer className="relative z-10 pt-12 pb-8 md:pt-40! md:pb-16">
      <div className="flex flex-col gap-6 lg:gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-end">
          <h1 className="text-foreground text-4xl sm:text-5xl sm:leading-none">
            <span className="block">Build on a solid</span>
            <span className="text-primary block">foundation.</span>
          </h1>
          <p className="text-foreground-lighter text-balance">
            Openstead is the managed platform for building with Postgres. Create a project, connect
            your app, and ship from one place.
          </p>
        </div>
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
      </SectionContainer>
    </section>
  )
}
