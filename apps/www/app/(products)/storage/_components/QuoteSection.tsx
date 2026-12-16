import { QuoteSection as SharedQuoteSection } from '../../_shared/QuoteSection'

export function QuoteSection() {
  return (
    <SharedQuoteSection
      quote={"Create buckets, upload files, and set access policies in your Openstead project."}
      author={{
        name: 'Openstead',
        role: 'Storage',
        image: '/brand-assets/openstead-mark-transparent.svg',
        link: '/',
      }}
    />
  )
}
