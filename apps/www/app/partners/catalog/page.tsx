import type { Metadata } from 'next'
import { Suspense } from 'react'

import IntegrationsContent from './IntegrationsContent'
import { canonicalAlternates } from '@/lib/canonical'

const META_TITLE = 'Openstead Partner Catalog'
const META_DESCRIPTION =
  'Explore the Openstead partner catalog as it grows.'

export const metadata: Metadata = {
  alternates: canonicalAlternates('/partners/catalog'),
  title: META_TITLE,
  description: META_DESCRIPTION,
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: 'https://openstead.tech/partners/catalog',
    images: [{ url: 'https://openstead.tech/brand-assets/openstead-mark.svg' }],
  },
}

export default function IntegrationPartnersPage() {
  return (
    <Suspense fallback={null}>
      <IntegrationsContent
        initialPartners={[]}
        metaTitle={META_TITLE}
        metaDescription={META_DESCRIPTION}
      />
    </Suspense>
  )
}
