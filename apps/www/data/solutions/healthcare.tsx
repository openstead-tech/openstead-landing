import {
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
import type { WhatItTakesSectionProps } from '@/components/Solutions/WhatItTakesSection'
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
  whatItTakes: WhatItTakesSectionProps
} = () => {
  const shared = getSharedSections()
  const sendTelemetryEvent = useSendTelemetryEvent()

  return {
    metadata: {
      metaTitle: 'Openstead for Healthcare',
      metaDescription:
        'project focused from day one. Plan healthcare applications with a Postgres project and review your security requirements with our team.',
    },
    heroSection: {
      id: 'hero',
      title: 'Openstead for Healthcare',
      h1: (
        <>
          <span className="block text-foreground">project focused from day one.</span>
          <span className="block md:ml-0">Build with confidence.</span>
        </>
      ),
      subheader: [
        <>
          Openstead provides Postgres projects and Studio tools. Review requirements for sensitive data with our team before deploying. Build patient-facing applications, clinical
          tools, and health data platforms with compliance built in.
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
              properties: { buttonLocation: 'Solutions: Healthcare page hero' },
            }),
        },
        {
          label: 'Request a demo',
          href: '/contact/sales',
          type: 'default' as any,
          onClick: () =>
            sendTelemetryEvent({
              action: 'request_demo_button_clicked',
              properties: { buttonLocation: 'Solutions: Healthcare page hero' },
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
          Why <span className="text-foreground">healthcare companies</span> choose Openstead
        </>
      ),
      subheading:
        'Build healthcare applications with a Postgres foundation and a clear access plan.',
      features: [
        {
          id: 'hipaa-baa',
          icon: HeartPulse,
          heading: 'project focused with a project access review.',
          subheading:
            'Enable the project permissions, sign a project access review, and store sensitive information on infrastructure that meets the Security Rule. Not a checkbox exercise. Real technical and administrative safeguards.',
        },
        {
          id: 'audit-trails',
          icon: List,
          heading: 'Audit trails that satisfy regulators.',
          subheading:
            'Review database logging and access requirements with your team before handling sensitive data.',
        },
        {
          id: 'patient-data',
          icon: Lock,
          heading: 'Patient data stays where it belongs.',
          subheading:
            'Encrypt at rest and in transit, enforce role-based access controls, and use RLS to guarantee that each provider, clinic, or patient only sees their own data. Multi-region deployment options support data residency requirements.',
        },
      ],
    },
    platform: {
      ...shared.platform,
      title: (
        <>
          Openstead is the <span className="text-foreground">project focused Postgres platform</span>{' '}
          you control
        </>
      ),
      subheading:
        'Openstead includes everything you need to build project focused healthcare applications.',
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
          <span className="text-foreground">medical records and health data of all types</span>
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
    whatItTakes: {
      id: 'what-it-takes',
      heading: <>Plan for <span className="text-foreground">health data requirements</span></>,
      items: [
        { id: 'security-review', description: 'Review project access and security requirements before using sensitive data.', url: '/security', linkLabel: 'Review security' },
        { id: 'contact-team', description: 'Discuss healthcare requirements with our team before choosing a deployment.', url: '/contact/sales', linkLabel: 'Contact us' },
      ],
    },
  }
}

export default data
