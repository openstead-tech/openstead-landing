import { CubeIcon } from '@heroicons/react/outline'
import { DASHBOARD_SIGN_UP_URL } from '@/lib/dashboard-links'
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
      logo?: React.ReactElement
      link?: string
    }
  }
  why: FeaturesSection
  platform: PlatformSectionProps
  developerExperience: ReturnType<typeof getSharedSections>['developerExperience']
  resultsSection: ResultsSectionProps
  featureGrid: FeatureGridProps
  securitySection: SecuritySectionProps
  ecosystemSection: FeaturesSection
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
      metaTitle: 'Openstead for Agents',
      metaDescription:
        'One platform for your agents. Memory, tools, and data in one place. Stop stitching together separate services.',
    },
    heroSection: {
      id: 'hero',
      title: 'Openstead for Agents',
      h1: (
        <>
          One platform for your agents.
          <br />
          <span className="text-foreground block">Memory, tools, and data in one place.</span>
        </>
      ),
      subheader: [
        <>
          Stop stitching together separate services for memory, vectors, auth, file storage, and
          APIs. Openstead gives your agents a complete Postgres backend with everything they need,
          from one dashboard, one connection string, one bill.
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
              properties: { buttonLocation: 'Solutions: Agents page hero' },
            }),
        },
        {
          label: 'Request a demo',
          href: '/contact/sales',
          type: 'default' as any,
          onClick: () =>
            sendTelemetryEvent({
              action: 'request_demo_button_clicked',
              properties: { buttonLocation: 'Solutions: Agents page hero' },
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
          Why <span className="text-foreground">agent builders</span> choose Openstead
        </>
      ),
      subheading:
        'You need infrastructure that keeps up with agents that plan, act, and learn autonomously. Openstead is the complete Postgres developer platform built for agentic workloads.',
      features: [
        {
          id: 'one-platform',
          icon: CubeIcon,
          heading: 'One platform, not five.',
          subheading:
            'Most agent stacks require a vector database, an auth provider, a file store, an API layer, and a separate Postgres instance. Start with a Postgres project and inspect it in Studio.',
        },
        {
          id: 'security-at-agent-speed',
          icon: Lock,
          heading: 'Security at agent speed.',
          subheading:
            'Agents make autonomous decisions with no human in the loop. Row Level Security ensures every database call respects tenant boundaries. Combined with project access controls and database audit logs, your agent workloads stay secure at production scale.',
        },
        {
          id: 'native-mcp',
          icon: (props: any) => (
            <svg
              width="23"
              height="23"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              {...props}
            >
              <path
                d="M19 5L22 2M2 22L5 19M7.5 13.5L10 11M10.5 16.5L13 14M6.3 20.3C6.52297 20.5237 6.78791 20.7013 7.07963 20.8224C7.37136 20.9435 7.68413 21.0059 8 21.0059C8.31587 21.0059 8.62864 20.9435 8.92036 20.8224C9.21209 20.7013 9.47703 20.5237 9.7 20.3L12 18L6 12L3.7 14.3C3.47626 14.523 3.29873 14.7879 3.17759 15.0796C3.05646 15.3714 2.99411 15.6841 2.99411 16C2.99411 16.3159 3.05646 16.6286 3.17759 16.9204C3.29873 17.2121 3.47626 17.477 3.7 17.7L6.3 20.3ZM12 6L18 12L20.3 9.7C20.5237 9.47703 20.7013 9.21209 20.8224 8.92036C20.9435 8.62864 21.0059 8.31587 21.0059 8C21.0059 7.68413 20.9435 7.37136 20.8224 7.07963C20.7013 6.78791 20.5237 6.52297 20.3 6.3L17.7 3.7C17.477 3.47626 17.2121 3.29873 16.9204 3.17759C16.6286 3.05646 16.3159 2.99411 16 2.99411C15.6841 2.99411 15.3714 3.05646 15.0796 3.17759C14.7879 3.29873 14.523 3.47626 14.3 3.7L12 6Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ),
          heading: 'Native MCP from day one.',
          subheading:
            'Use the Openstead Studio MCP endpoint to connect compatible AI editors to your project.',
        },
      ],
    },
    platform: {
      ...shared.platform,
      title: (
        <>
          Openstead is the Postgres platform{' '}
          <span className="text-foreground">your agents control</span>
        </>
      ),
      subheading: 'Everything your agents need to connect, query, and act on your data.',
    },
    developerExperience: shared.developerExperience,
    resultsSection: shared.resultsSection,
    featureGrid: shared.featureGrid,
    securitySection: {
      id: 'security',
      label: 'Security',
      heading: (
        <>
          Trusted for <span className="text-foreground">agent workloads in production</span>
        </>
      ),
      subheading:
        'Keep your data secure with project access controls. Your data is encrypted at rest and in transit, with built-in tools for monitoring and managing security threats.',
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
    ecosystemSection: {
      id: 'ecosystem',
      label: '',
      heading: (
        <>
          Works with every <span className="text-foreground">agent framework</span>
        </>
      ),
      subheading: 'Openstead integrates with the tools and frameworks agent builders already use.',
      features: [
        {
          id: 'agent-frameworks',
          icon: CubeIcon,
          heading: 'Agent frameworks.',
          subheading:
            'LangChain and any framework that speaks SQL, REST, or MCP—including CrewAI, AutoGen, and others.',
        },
        {
          id: 'ai-providers',
          icon: Check,
          heading: 'AI providers.',
          subheading:
            'OpenAI, Anthropic, Google, Mistral, and any model provider. Openstead is model-agnostic.',
        },
        {
          id: 'development-tools',
          icon: Check,
          heading: 'Development tools.',
          subheading:
            'Cursor, Windsurf, VS Code Copilot, Claude Code, and every editor that supports MCP.',
        },
      ],
    },
    platformStarterSection: {
      id: 'quickstarts',
      heading: (
        <>
          <span className="text-foreground">Get started</span>
        </>
      ),
      subheading:
        'Copy these prompts into your AI editor to scaffold agent infrastructure on Openstead:',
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
