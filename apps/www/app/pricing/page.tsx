import type { Metadata } from 'next'

import PricingContent from './PricingContent'
import { breadcrumbs } from '@/lib/breadcrumbs'
import { canonicalAlternates } from '@/lib/canonical'
import { breadcrumbListSchema, serializeJsonLd } from '@/lib/json-ld'
import { mdAlternates } from '@/lib/md-alternates'

export const metadata: Metadata = {
  title: 'Pricing | Openstead',
  description: 'Openstead plans for individuals and teams. Start free, or choose Pro or Team billing monthly in USD.',
  alternates: {
    ...canonicalAlternates('/pricing'),
    ...mdAlternates('pricing'),
  },
  openGraph: {
    title: 'Pricing | Openstead',
    description: 'Openstead plans for individuals and teams. Start free, or choose Pro or Team billing monthly in USD.',
    url: 'https://openstead.tech/pricing',
  },
}

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbListSchema(breadcrumbs.pricing)),
        }}
      />
      <PricingContent />
    </>
  )
}
