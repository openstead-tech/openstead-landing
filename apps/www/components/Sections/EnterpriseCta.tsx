import SectionContainer from '~/components/Layouts/SectionContainer'
import Link from 'next/link'
import React from 'react'
import { Button } from 'ui'

const EnterpriseCta = () => {
  return (
    <SectionContainer>
      <div className="flex flex-col text-center gap-4 py-8 items-center justify-center">
        <h2 className="heading-gradient text-2xl sm:text-3xl xl:text-4xl">
          Openstead Vector for Enterprise
        </h2>
        <p className="mx-auto text-foreground-lighter w-full">
          Talk to us about scaling Openstead Vector{' '}
          <br className="hidden md:block" />
          and managing embeddings at scale.
        </p>
        <div className="w-full mt-4 flex items-center justify-center text-center gap-4">
          <Button variant="primary" asChild size="medium">
            <Link href="/contact/enterprise">Contact sales</Link>
          </Button>
        </div>
      </div>
    </SectionContainer>
  )
}

export default EnterpriseCta
