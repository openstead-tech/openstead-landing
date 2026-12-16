import type { GoPageInput } from 'marketing'

const page: GoPageInput = {
  template: 'thank-you',
  slug: 'multigres-early-access/thank-you',
  metadata: {
    title: 'Postgres request received | Openstead',
    description: 'Thanks for contacting Openstead about dedicated Postgres.',
    ogImage: '/brand-assets/openstead-mark.svg',
  },
  hero: {
    title: 'Thanks for your request',
    subtitle: 'Dedicated Postgres',
    description:
      'We received your request. Our team will review your workload details and follow up with next steps.',
    ctas: [
      {
        label: 'Explore Database',
        href: '/database',
        variant: 'secondary',
      },
      {
        label: 'Back to Openstead',
        href: '/',
        variant: 'secondary',
      },
    ],
  },
}

export default page
