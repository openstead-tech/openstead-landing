import type { Metadata } from 'next'

import { HomeContent } from './_components/HomeContent'
import { DEFAULT_META_DESCRIPTION } from '@/lib/constants'
import {
  organizationSchema,
  serializeJsonLd,
  serviceSchema,
  softwareApplicationSchema,
  websiteSchema,
} from '@/lib/json-ld'
import { mdAlternates } from '@/lib/md-alternates'

export const metadata: Metadata = {
  alternates: {
    ...mdAlternates('index'),
    canonical: 'https://openstead.tech',
  },
}

export default function HomePage() {
  return (
    <>
      <link rel="ai-catalog" href="/.well-known/ai-catalog.json" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            softwareApplicationSchema({
              name: 'Openstead',
              description: DEFAULT_META_DESCRIPTION,
              url: 'https://openstead.tech',
              image: 'https://openstead.tech/brand-assets/openstead-mark.svg',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            serviceSchema({
              name: 'Openstead',
              description: DEFAULT_META_DESCRIPTION,
              url: 'https://openstead.tech',
              serviceType: 'Managed Postgres platform',
              offerings: [
                { name: 'Database', url: 'https://openstead.tech/database' },
                { name: 'Authentication', url: 'https://openstead.tech/auth' },
                { name: 'Storage', url: 'https://openstead.tech/storage' },
                { name: 'Edge Functions', url: 'https://openstead.tech/edge-functions' },
                { name: 'Realtime', url: 'https://openstead.tech/realtime' },
                { name: 'Vector', url: 'https://openstead.tech/vector' },
              ],
            })
          ),
        }}
      />
      <HomeContent />
    </>
  )
}
