import type { Metadata } from 'next'

import { ComputeContent } from './_components/ComputeContent'
import { canonicalAlternates } from '@/lib/canonical'
import { mdAlternates } from '@/lib/md-alternates'

export const metadata: Metadata = {
  title: 'Compute | Openstead',
  description:
    'Explore compute for backend services. Availability and pricing will be announced as the product develops.',
  alternates: {
    ...canonicalAlternates('/compute'),
    ...mdAlternates('compute'),
  },
}

export default function ComputePage() {
  return <ComputeContent />
}
