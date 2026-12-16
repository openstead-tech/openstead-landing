import { QuoteSection as SharedQuoteSection } from '../../_shared/QuoteSection'

export function QuoteSection() {
  return (
    <SharedQuoteSection
      quote={"Use realtime channels to build interfaces that respond to changes as they happen."}
      author={{
        name: 'Openstead',
        role: 'Realtime',
        image: '/brand-assets/openstead-mark-transparent.svg',
        link: '/',
      }}
    />
  )
}
