import { CubeIcon } from '@heroicons/react/outline'
import { DASHBOARD_SIGN_UP_URL } from '@/lib/dashboard-links'
import { useBreakpoint } from 'common'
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
import { Image } from 'ui-patterns/Image'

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
  const isXs = useBreakpoint(640)
  const shared = getSharedSections()
  const sendTelemetryEvent = useSendTelemetryEvent()

  return {
    metadata: {
      metaTitle: 'Openstead for B2B SaaS',
      metaDescription:
        'Ship faster. Scale smarter. Own your backend. Openstead gives B2B SaaS teams the tools to build, launch, and scale modern applications.',
    },
    heroSection: {
      id: 'hero',
      title: 'Openstead for B2B SaaS',
      h1: (
        <>
          <span className="block text-foreground">Ship faster. Scale smarter.</span>
          <span className="block md:ml-0">Own your backend.</span>
        </>
      ),
      subheader: [
        <>
          Openstead gives B2B SaaS teams the tools to build, launch, and scale modern applications
          without backend complexity. Focus on product velocity, multi-tenant architecture, and zero
          backend boilerplate.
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
              properties: { buttonLocation: 'Solutions: B2B SaaS page hero' },
            }),
        },
        {
          label: 'Request a demo',
          href: '/contact/sales',
          type: 'default' as any,
          onClick: () =>
            sendTelemetryEvent({
              action: 'request_demo_button_clicked',
              properties: { buttonLocation: 'Solutions: B2B SaaS page hero' },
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
          Why <span className="text-foreground">B2B SaaS companies</span> choose Openstead
        </>
      ),
      subheading:
        'Build high-velocity SaaS products on a modern backend platform that balances developer speed with architectural integrity.',
      features: [
        {
          id: 'multi-tenant',
          icon: CubeIcon,
          heading: 'Ship multi-tenant apps without the plumbing.',
          subheading:
            'RLS enforces tenant isolation at the database layer. RBAC controls what each user role can access. No custom middleware, no tenant-routing code, no data leakage risk.',
        },
        {
          id: 'own-your-data',
          icon: Lock,
          heading: 'Own your data layer, avoid lock-in.',
          subheading:
            'Openstead is just Postgres. No proprietary query language, no vendor-specific APIs. Export your data, self-host if you need to, and keep full control of your architecture.',
        },
        {
          id: 'scale',
          icon: Check,
          heading: 'Scale from first customer to enterprise tier.',
          subheading:
            'Start with a Postgres project, then plan capacity and access as your application grows.',
        },
      ],
    },
    platform: {
      ...shared.platform,
      title: (
        <>
          Openstead is the <span className="text-foreground">Postgres platform</span> you control
        </>
      ),
      subheading:
        'Openstead includes everything you need to deliver robust, scalable, and dependable software as a service.',
    },
    developerExperience: shared.developerExperience,
    resultsSection: shared.resultsSection,
    featureGrid: shared.featureGrid,
    securitySection: {
      id: 'security',
      label: 'Security',
      heading: (
        <>
          Trusted for <span className="text-foreground">B2B SaaS solutions at every stage</span>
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
