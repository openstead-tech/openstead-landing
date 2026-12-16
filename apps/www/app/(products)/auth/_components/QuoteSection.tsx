import { QuoteSection as SharedQuoteSection } from '../../_shared/QuoteSection'

export function QuoteSection() {
  return (
    <SharedQuoteSection
      quote={"Add sign-in to your app and control data access with Postgres Row Level Security."}
      highlight={"Manage users and sessions in Studio."}
      author={{
        name: 'Openstead',
        role: 'Auth',
        image: '/brand-assets/openstead-mark-transparent.svg',
        link: '/',
      }}
    />
  )
}
