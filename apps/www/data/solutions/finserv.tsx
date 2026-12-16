import {
  Check,
  ClipboardCheck,
  FolderLock,
  HeartPulse,
  Lightbulb,
  List,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Users,
  UserX,
} from 'lucide-react'
import { DASHBOARD_SIGN_UP_URL } from '@/lib/dashboard-links'
import { PRODUCT_SHORTNAMES } from 'shared-data/products'
import { Image } from 'ui-patterns/Image'

import MainProducts from '../MainProducts'
import { getSharedSections } from './shared-sections'
import {
  FrameworkLink,
  type FeaturesSection,
  type HeroSection,
  type Metadata,
} from './solutions.utils'
import type { SecuritySectionProps } from '@/components/Enterprise/Security'
import { frameworks } from '@/components/Hero/HeroFrameworks'
import type { FeatureGridProps } from '@/components/Solutions/FeatureGrid'
import type { PlatformSectionProps } from '@/components/Solutions/PlatformSection'
import type { ResultsSectionProps } from '@/components/Solutions/ResultsSection'
import { TwoColumnsSectionProps } from '@/components/Solutions/TwoColumnsSection'
import { useSendTelemetryEvent } from '@/lib/telemetry'

const data: () => {
  metadata: Metadata
  heroSection: HeroSection
  singleQuote: {
    id: string
    quote: {
      text: string
      author: string
      role: string
      link?: string
      logo?: React.ReactElement
    }
  }
  why: FeaturesSection
  platform: PlatformSectionProps
  developerExperience: ReturnType<typeof getSharedSections>['developerExperience']
  resultsSection: ResultsSectionProps
  featureGrid: FeatureGridProps
  securitySection: SecuritySectionProps
  platformStarterSection: TwoColumnsSectionProps
  customerEvidence: {
    id: string
    heading: React.ReactNode
    customers: Array<{
      name: string
      logo?: string
      highlights: string[]
      cta?: { label: string; href: string }
    }>
  }
} = () => {
  const shared = getSharedSections()
  const sendTelemetryEvent = useSendTelemetryEvent()

  return {
    metadata: {
      metaTitle: 'Openstead for Financial Services',
      metaDescription:
        'Build financial applications on Postgres and review regulatory requirements before deployment.',
    },
    heroSection: {
      id: 'hero',
      title: 'Openstead for Financial Services',
      h1: (
        <>
          <span className="block text-foreground">Secure, compliant financial applications</span>
          <span className="block md:ml-0">without the complexity.</span>
        </>
      ),
      subheader: [
        <>
          Openstead is a Postgres development platform with project access controls, ACID transactions,
          Postgres data, and audit trails built in. Build for trading, payments, lending, and
          embedded finance from one platform.
        </>,
      ],
      image: undefined,
      ctas: [
        {
          label: 'Start your project',
          href: DASHBOARD_SIGN_UP_URL,
          type: 'primary' as any,
          onClick: () =>
            sendTelemetryEvent({
              action: 'start_project_button_clicked',
              properties: { buttonLocation: 'Solutions: FinServ page hero' },
            }),
        },
        {
          label: 'Request a demo',
          href: '/contact/sales',
          type: 'default' as any,
          onClick: () =>
            sendTelemetryEvent({
              action: 'request_demo_button_clicked',
              properties: { buttonLocation: 'Solutions: FinServ page hero' },
            }),
        },
      ],
    },
    singleQuote: {
      id: 'social-proof',
      quote: {
        text: 'Create a Postgres project and use Studio to explore your schema, data, and project settings.',
        author: 'Openstead Inc.',
        role: 'Product guide',
        link: '/support',
      },
    },
    why: {
      id: 'why-supabase',
      label: '',
      heading: (
        <>
          Why <span className="text-foreground">financial services companies</span> choose Openstead
        </>
      ),
      subheading: 'Build secure, scalable financial applications using a trusted data platform.',
      features: [
        {
          id: 'compliance',
          icon: ShieldCheck,
          heading: 'Compliance you can prove, not just claim.',
          subheading:
            'Project access controls with comprehensive audit logs, encryption at rest and in transit, and database-level access controls. Review your regulatory requirements with our team before deploying.',
        },
        {
          id: 'transactional-integrity',
          icon: Check,
          heading: 'Transactional integrity at every layer.',
          subheading:
            'Postgres provides full ACID compliance for settlements, reversals, and multi-step financial operations. No partial writes, no eventual consistency surprises. Your ledger stays correct.',
        },
        {
          id: 'realtime-data',
          icon: MainProducts[PRODUCT_SHORTNAMES.REALTIME].icon,
          heading: 'Real-time data for real-time decisions.',
          subheading:
            'Use Postgres transactions and design the application monitoring your workload requires.',
        },
      ],
    },
    platform: {
      ...shared.platform,
      title: (
        <>
          Openstead is the <span className="text-foreground">Postgres based Postgres platform</span>{' '}
          you control
        </>
      ),
      subheading:
        'Openstead includes everything you need to build secure, compliant financial applications.',
    },
    developerExperience: shared.developerExperience,
    resultsSection: shared.resultsSection,
    featureGrid: shared.featureGrid,
    securitySection: {
      id: 'security',
      label: 'Security',
      heading: (
        <>
          Trusted for{' '}
          <span className="text-foreground">financial solutions and transactions of all types</span>
        </>
      ),
      subheading:
        "Keep your data secure with project access controls. Your customers' data is encrypted at rest and in transit, with built-in tools for monitoring and managing security threats.",
      features: [
        { icon: ShieldCheck, heading: 'Project access controls' },
        { icon: HeartPulse, heading: 'Project permissions' },
        { icon: ShieldAlert, heading: 'DDoS Protection' },
        { icon: Lock, heading: 'Multi-factor Authentication' },
        { icon: ClipboardCheck, heading: 'Vulnerability Management' },
        { icon: Users, heading: 'Role-based access control' },
        { icon: List, heading: 'Database Audit Logs' },
        { icon: Lightbulb, heading: 'Security Advisors' },
        { icon: FolderLock, heading: 'Encrypted Storage' },
        { icon: UserX, heading: 'Network restrictions' },
      ],
      cta: {
        label: 'Learn about security',
        url: '/security',
      },
    },
    platformStarterSection: {
      id: 'quickstarts',
      heading: (
        <>
          <span className="text-foreground">Choose your platform</span> to start building in seconds
        </>
      ),
      headingRight: (
        <>
          Or, start with <span className="text-foreground">Openstead AI Prompts</span>
        </>
      ),
      docsUrl: '/support',
      leftFooter: (
        <div className="grid grid-cols-5 divide-x divide-y rounded-lg overflow-hidden border">
          {frameworks.map((framework) => (
            <FrameworkLink key={framework.name} framework={framework} />
          ))}
        </div>
      ),
      aiPrompts: [
        { id: 'schema', title: 'Plan a Postgres schema', code: 'Design a Postgres schema for this app, including keys, indexes, and a migration plan.', language: 'markdown' },
        { id: 'query', title: 'Review a SQL query', code: 'Review this SQL query for correctness and performance. Explain any risks.', language: 'markdown' },
        { id: 'access', title: 'Plan project access', code: 'List the roles this project needs and the least access each role should receive.', language: 'markdown' },
        { id: 'debug', title: 'Debug a database error', code: 'Explain this Postgres error and propose a safe way to test a fix.', language: 'markdown' },
      ],
    },
    customerEvidence: {
      id: 'case-studies',
      heading: <>Explore <span className="text-foreground">Openstead</span></>,
      customers: [
        { name: 'Postgres projects', logo: '/brand-assets/openstead-mark.svg', highlights: ['Create a database project', 'Work with standard SQL tools'], cta: { label: 'Explore Postgres', href: '/solutions/hosted-postgres' } },
        { name: 'Openstead Studio', logo: '/brand-assets/openstead-mark.svg', highlights: ['Inspect tables and schema', 'Review project settings'], cta: { label: 'Explore Studio', href: '/solutions/developers' } },
      ],
    },
  }
}

export default data
