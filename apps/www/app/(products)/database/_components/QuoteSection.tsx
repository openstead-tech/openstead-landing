import { QuoteSection as SharedQuoteSection } from '../../_shared/QuoteSection'

export function QuoteSection() {
  return (
    <SharedQuoteSection
      quote={"Use Postgres with a project URL and publishable key. Manage tables and data in Studio."}
      highlight={"Keep your data portable."}
      author={{
        name: 'Openstead',
        role: 'Database',
        image: '/brand-assets/openstead-mark-transparent.svg',
        link: '/',
      }}
    />
  )
}
