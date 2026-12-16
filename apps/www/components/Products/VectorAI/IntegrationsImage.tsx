import { getAnimation, INITIAL_BOTTOM } from '~/lib/animations'
import { useBreakpoint } from 'common'
import { domAnimation, LazyMotion, m, useInView } from 'motion/react'
import { useTheme } from 'next-themes'
import Image from 'next/image'
import React, { useRef } from 'react'

const IntegrationsImage = () => {
  const ref = useRef(null)
  const { resolvedTheme } = useTheme()
  const isMobile = useBreakpoint(767)
  const isInView = useInView(ref, { margin: '-15%', once: true })

  const initial = INITIAL_BOTTOM
  const animate = getAnimation({})

  const image = resolvedTheme?.includes('dark')
    ? `/images/product/vector/vector-tools-dark${isMobile ? '-mobile' : ''}.png`
    : `/images/product/vector/vector-tools-light${isMobile ? '-mobile' : ''}.png`

  const ResolvedImage = () => (
    <Image
      src={image}
      alt="Diagram of machine learning tools that can work with Postgres vectors"
      layout="fill"
      objectFit="contain"
      quality={100}
    />
  )

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        ref={ref}
        initial={initial}
        animate={isInView ? animate : initial}
        className="relative w-full h-full"
      >
        <div className="w-full aspect-2/1 md:aspect-3/1">
          <ResolvedImage />
          <div className="absolute inset-x-0 bottom-0 flex h-[16%] items-center justify-center bg-alternative text-sm font-mono tracking-[0.2em] text-foreground-light md:text-lg">
            OPENSTEAD VECTOR
          </div>
        </div>
      </m.div>
    </LazyMotion>
  )
}

export default IntegrationsImage
