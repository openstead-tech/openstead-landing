'use client'

import SectionContainerWithCn from '~/components/Layouts/SectionContainerWithCn'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Button } from 'ui'

const TERMINAL_LINES: { text: string; delay: number; dim?: boolean; accent?: boolean }[] = [
  { text: 'Openstead Compute — private alpha', delay: 0 },
  { text: 'Access: invitation required', delay: 0.3, dim: true },
  { text: 'Runtime and region: confirmed per participant', delay: 0.6, dim: true },
  { text: 'Pricing: announced before paid usage', delay: 0.9, dim: true },
]

function TerminalAnimation() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const prefersReducedMotion = useReducedMotion()
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    // Show the finished output straight away rather than typing it out.
    if (prefersReducedMotion) {
      setVisibleCount(TERMINAL_LINES.length)
      return
    }

    const timeouts: ReturnType<typeof setTimeout>[] = []
    TERMINAL_LINES.forEach((line, i) => {
      timeouts.push(setTimeout(() => setVisibleCount(i + 1), line.delay * 1000))
    })
    return () => timeouts.forEach(clearTimeout)
  }, [inView, prefersReducedMotion])

  return (
    <div ref={ref} className="w-full rounded-lg border border-border bg-surface-75 overflow-hidden">
      <div className="flex items-center gap-1.5 px-2 py-2 border-b border-border bg-surface-200">
        <span className="ml-2 text-xs text-foreground-muted font-mono uppercase">Terminal</span>
      </div>
      <div className="px-4 md:px-6 font-mono text-xs md:text-sm leading-relaxed h-[240px] flex flex-col justify-start items-start text-left pt-4">
        <AnimatePresence>
          {TERMINAL_LINES.slice(0, visibleCount).map((line, i) => (
            <motion.div
              key={i}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 1 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className={
                line.accent ? 'text-brand' : line.dim ? 'text-foreground-light' : 'text-foreground'
              }
            >
              {line.text || ' '}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

export function DeploySection() {
  return (
    <SectionContainerWithCn spacing="sections">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div className="flex flex-col items-start gap-4">
          <span className="text-foreground-muted font-mono text-xs uppercase tracking-widest">
            Deployment
          </span>
          <h2 className="text-2xl md:text-4xl text-foreground">
            Deploy from
            <span className="text-foreground-lighter block">wherever you work</span>
          </h2>
          <p className="text-foreground-lighter text-sm lg:text-base">
            Compute deployment access is currently limited to the private alpha. We will share the
            supported workflows with invited participants.
          </p>
          <Button asChild>
            <Link href="#waitlist">Join the waitlist</Link>
          </Button>
        </div>
        <TerminalAnimation />
      </div>
    </SectionContainerWithCn>
  )
}
