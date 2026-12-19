import CTABanner from '~/components/CTABanner'
import DefaultLayout from '~/components/Layouts/Default'

import PricingPlansSection from './PricingPlansSection'

export default function PricingContent() {
  return (
    <DefaultLayout>
      <div className="relative z-10 pt-8 pb-12 xl:py-16">
        <div className="mx-auto max-w-7xl px-8 text-center sm:px-6 lg:px-8">
          <h1 className="h1">Openstead pricing</h1>
          <p className="p mt-4 text-lg">
            Start free, then choose a monthly plan for your organization. Taxes are calculated at
            checkout.
          </p>
        </div>
      </div>
      <PricingPlansSection />
      <div className="mx-auto max-w-4xl px-8 py-16 text-center text-sm text-foreground-light">
        Paid plans are billed monthly in USD. Enterprise pricing is tailored to your organization.
      </div>
      <CTABanner />
    </DefaultLayout>
  )
}
