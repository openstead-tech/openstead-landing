export type PlanId = 'free' | 'pro' | 'team' | 'enterprise'

export interface PricingInformation {
  id: 'tier_free' | 'tier_pro' | 'tier_team' | 'tier_enterprise'
  planId: PlanId
  name: string
  nameBadge?: string
  costUnit?: string
  href: string
  priceLabel?: string
  priceMonthly: number | string
  warning?: string
  warningTooltip?: string
  description: string
  preface: string
  features: (string | string[])[]
  footer?: string
  cta: string
}

export const plans: PricingInformation[] = [
  {
    id: 'tier_free',
    planId: 'free',
    name: 'Free',
    costUnit: '/ month',
    href: 'https://app.openstead.tech/sign-up',
    priceMonthly: 0,
    description: 'For personal projects and prototypes.',
    preface: 'Included in this plan',
    features: [
      '2 projects',
      '1 member',
      '500 MB database storage',
      '1 GB file storage per project',
      '1-day log retention',
    ],
    footer: 'Up to 2 projects per organization. No monthly subscription fee.',
    cta: 'Get started',
  },
  {
    id: 'tier_pro',
    planId: 'pro',
    name: 'Pro',
    nameBadge: 'Most popular',
    costUnit: '/ month',
    href: 'https://app.openstead.tech/sign-up',
    priceMonthly: 15,
    description: 'For developers shipping production apps.',
    preface: 'Everything in Free, plus',
    features: [
      '5 projects',
      '3 members',
      '8 GB database storage',
      '50 GB file storage per project',
      '7-day log retention',
      'Daily backups',
    ],
    footer: 'Up to 5 projects per organization. Billed monthly.',
    cta: 'Get started',
  },
  {
    id: 'tier_team',
    planId: 'team',
    name: 'Team',
    costUnit: '/ month',
    href: 'https://app.openstead.tech/sign-up',
    priceMonthly: 49,
    description: 'For teams working across multiple projects.',
    preface: 'Everything in Pro, plus',
    features: [
      '15 projects',
      '10 members',
      '30 GB database storage',
      '200 GB file storage per project',
      '30-day log retention',
      'Advanced permissions',
      'Audit logs',
      'Single sign-on',
    ],
    footer: 'Up to 15 projects per organization. Billed monthly.',
    cta: 'Get started',
  },
  {
    id: 'tier_enterprise',
    planId: 'enterprise',
    name: 'Enterprise',
    href: 'https://openstead.tech/contact',
    priceMonthly: 'Custom',
    description: 'For organizations with custom infrastructure and security requirements.',
    preface: 'Everything in Team, plus',
    features: [
      'Custom project and member limits',
      'Custom storage and log retention',
      'Advanced permissions',
      'Single sign-on',
    ],
    cta: 'Contact us',
  },
] as const
