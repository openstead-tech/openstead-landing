import type { Metadata } from 'next'

import { ApiSection } from './_components/ApiSection'
import { DatabaseContent } from './_components/DatabaseContent'
import { canonicalAlternates } from '@/lib/canonical'
import { mdAlternates } from '@/lib/md-alternates'

export const metadata: Metadata = {
  title: 'Postgres Database | Openstead',
  description:
    'Build on Postgres with Openstead. Manage your schema and data in Studio and keep your database portable.',
  alternates: {
    ...canonicalAlternates('/database'),
    ...mdAlternates('database'),
  },
}

export default function DatabasePage() {
  return <DatabaseContent apiSlot={<ApiSection />} />
}
