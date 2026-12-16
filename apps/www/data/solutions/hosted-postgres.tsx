import { useBreakpoint } from 'common'
import { DASHBOARD_SIGN_UP_URL } from '@/lib/dashboard-links'
import {
  Activity,
  Blocks,
  Bot,
  Cable,
  CalendarClock,
  Code2,
  Database,
  DatabaseBackup,
  GitBranch,
  GitFork,
  Globe,
  HardDrive,
  HeartPulse,
  History,
  KeyRound,
  LayoutDashboard,
  Lightbulb,
  List,
  ListOrdered,
  Lock,
  LockKeyhole,
  Network,
  Scaling,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  Table2,
  Users,
  UserX,
  Wallet,
  Webhook,
  Workflow,
} from 'lucide-react'

import { FrameworkLink, getEditors, type HeroSection, type Metadata } from './solutions.utils'
import type { SecuritySectionProps } from '@/components/Enterprise/Security'
import { frameworks } from '@/components/Hero/HeroFrameworks'
import Logos from '@/components/logos'
import type { CtaSectionProps } from '@/components/Solutions/CtaSection'
import type { FeatureGridProps } from '@/components/Solutions/FeatureGrid'
import type { MPCSectionProps } from '@/components/Solutions/MPCSection'
import type { PricingComparisonSectionProps } from '@/components/Solutions/PricingComparisonSection'
import type { ResultsSectionProps } from '@/components/Solutions/ResultsSection'
import { TwoColumnsSectionProps } from '@/components/Solutions/TwoColumnsSection'
import type { FeaturesSection } from '@/data/solutions/solutions.utils'
import { useSendTelemetryEvent } from '@/lib/telemetry'

const TELEMETRY_LOCATION = 'Solutions: Hosted Postgres page'

const data: () => {
  metadata: Metadata
  heroSection: HeroSection
  why: FeaturesSection
  pricing: PricingComparisonSectionProps
  included: FeatureGridProps
  bundled: FeatureGridProps
  resultsSection: ResultsSectionProps
  performanceGrid: FeatureGridProps
  securitySection: SecuritySectionProps
  platformUpsell: CtaSectionProps
  platformStarterSection: TwoColumnsSectionProps
  mcp: MPCSectionProps
} = () => {
  const isXs = useBreakpoint(640)
  const editors = getEditors(isXs)
  const sendTelemetryEvent = useSendTelemetryEvent()

  return {
    metadata: {
      metaTitle: 'Hosted Postgres | Openstead',
      metaDescription:
        'Start a Postgres project with Openstead Studio. Explore your schema, data, and project settings from one dashboard.',
    },
    heroSection: {
      id: 'hero',
      title: 'Hosted Postgres',
      h1: <>Managed Postgres in seconds.</>,
      subheader: [
        <>
          Start with a Postgres project and inspect it in Studio:
          advisors, connection pooling, APIs, and everything you need to run Postgres in production.
          The rest of the platform is ready when you need it.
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
              properties: { buttonLocation: `${TELEMETRY_LOCATION} hero` },
            }),
        },
        {
          label: 'Request a demo',
          href: '/contact/sales',
          type: 'default' as any,
          onClick: () =>
            sendTelemetryEvent({
              action: 'request_demo_button_clicked',
              properties: { buttonLocation: `${TELEMETRY_LOCATION} hero` },
            }),
        },
      ],
      footer: (
        <div className="flex flex-col items-center gap-6 mt-8">
          <p className="text-center text-foreground-light">
            Postgres is trusted in production by teams of every size
          </p>
          <Logos showHeading={false} className="pb-0!" />
          <p className="text-center text-sm text-foreground-lighter">
            Postgres projects and a familiar Studio workspace
          </p>
        </div>
      ),
    },
    why: {
      id: 'why-supabase',
      label: '',
      heading: (
        <>
          Why developers choose Openstead for{' '}
          <span className="text-foreground">hosted Postgres</span>
        </>
      ),
      subheading:
        'You came for a Postgres database. You get a fully managed one, plus the tools you would otherwise build or buy. Pure Postgres, no lock-in.',
      features: [
        {
          id: 'real-postgres',
          icon: Database,
          heading: 'Real Postgres, fully managed',
          subheading:
            'Connect with psql, pgAdmin, or any standard client. Use native extensions and Row Level Security. We handle provisioning, patching, backups, and uptime.',
        },
        {
          id: 'free-to-start',
          icon: Wallet,
          heading: 'See plans as you grow',
          subheading:
            'Start a project and compare plan allowances before upgrading.',
        },
        {
          id: 'more-than-a-database',
          icon: LayoutDashboard,
          heading: 'More than a database, from day one',
          subheading:
            'Use Studio to inspect your database, edit tables, run SQL, and review your project settings.',
        },
        {
          id: 'built-to-scale',
          icon: Scaling,
          heading: 'Built to scale, dependable under pressure',
          subheading:
            'Plan storage and recovery for your workload with our team.',
        },
      ],
    },
    pricing: {
      id: 'pricing',
      heading: <>Postgres for <span className="text-foreground">your next project</span></>,
      subheading: 'Compare the available Openstead plans and review current prices before choosing a plan.',
      plans: [{ name: 'Hobby' }, { name: 'Pro', highlight: true }],
      rows: [
        { feature: 'Plan price', values: ['See pricing', 'See pricing'] },
        { feature: 'Postgres project', values: [true, true] },
        { feature: 'Studio dashboard', values: [true, true] },
        { feature: 'SQL and table editors', values: [true, true] },
        { feature: 'Project access settings', values: [true, true] },
        { feature: 'Team collaboration', values: ['See plan', 'See plan'] },
        { feature: 'Storage allowance', values: ['See plan', 'See plan'] },
        { feature: 'Support', values: ['See plan', 'See plan'] },
      ],
      cta: { label: 'See full pricing', url: '/pricing' },
    },
    included: {
      id: 'included',
      heading: 'More than a database',
      subheading:
        'Explore the tools available for your Postgres project in Studio.',
      features: [
        {
          id: 'managed-postgres',
          title: 'Fully managed Postgres',
          description:
            'A dedicated Postgres instance, provisioned in seconds and kept patched and online.',
          icon: Database,
        },
        {
          id: 'studio-dashboard',
          title: 'Studio dashboard',
          description:
            'Manage your database from a clean UI: browse data, inspect schema, and run queries from anywhere.',
          icon: LayoutDashboard,
        },
        {
          id: 'table-editor',
          title: 'Table editor',
          description:
            'A spreadsheet-style view to create, edit, and explore tables without writing SQL.',
          icon: Table2,
        },
        {
          id: 'sql-editor',
          title: 'SQL editor',
          description:
            'Write and run SQL in the browser, save snippets, and share queries with your team.',
          icon: SquareTerminal,
        },
        {
          id: 'automatic-backups',
          title: 'Automatic backups',
          description:
            'Review backup availability and retention for your project plan.',
          icon: DatabaseBackup,
        },
        {
          id: 'pitr',
          title: 'Backups',
          description: 'Discuss recovery options and retention with our team.',
          icon: History,
        },
        {
          id: 'connection-pooling',
          title: 'Connection pooling',
          description:
            'Use standard Postgres connections; review connection limits for your plan.',
          icon: Network,
        },
        {
          id: 'read-replicas',
          title: 'Project settings',
          description:
            'Review project placement and capacity with our team.',
          icon: GitFork,
        },
        {
          id: 'branching',
          title: 'Branching',
          description:
            'Plan development and preview workflows around your Postgres project.',
          icon: GitBranch,
        },
        {
          id: 'migrations-cli',
          title: 'Migrations and CLI',
          description: (
            <>
              Version-control your schema and connect with{' '}
              <code className="text-xs">psql</code>. Use your preferred{' '}
              <a
                href="/docs/guides/local-development/running-multiple-local-projects#turn-on-the-stack-commands"
                className="hover:text-foreground underline"
              >
                workflow
              </a>
              , run separate development and production environments.
            </>
          ),
          icon: SquareTerminal,
        },
        {
          id: 'full-sql-access',
          title: 'Full SQL access',
          description:
            'CTEs, triggers, foreign keys, JSONB, full-text search, stored procedures, and PL/pgSQL.',
          icon: Code2,
        },
        {
          id: 'extension-ecosystem',
          title: 'The Postgres extension ecosystem',
          description:
            'Review supported extensions for your database project.',
          icon: Blocks,
        },
      ],
    },
    bundled: {
      id: 'bundled',
      heading: 'Your database is an application platform',
      subheading:
        'Build your own application services on a Postgres foundation.',
      features: [
        {
          id: 'rest-apis',
          title: 'Auto-generated REST APIs',
          description:
            'Use standard Postgres tools to query your project data.',
          icon: Webhook,
        },
        {
          id: 'graphql',
          title: 'GraphQL',
          description: 'Build an API for your app using your preferred framework and Postgres client.',
          icon: Workflow,
        },
        {
          id: 'observability',
          title: 'Observability and logs',
          description: 'Built-in logs, reports, and query performance tools for fast debugging.',
          icon: Activity,
        },
        {
          id: 'advisors',
          title: 'Performance and Security Advisors',
          description:
            'Automatic checks that flag missing indexes, slow queries, and risky access policies before they bite.',
          icon: Lightbulb,
        },
        {
          id: 'cron',
          title: 'Cron',
          description:
            'Schedule recurring jobs with cron syntax, managed inside Postgres with pg_cron.',
          icon: CalendarClock,
        },
        {
          id: 'queues',
          title: 'Queues',
          description:
            'A Postgres-native durable message queue with guaranteed delivery, powered by pgmq.',
          icon: ListOrdered,
        },
        {
          id: 'vault',
          title: 'Vault',
          description: 'Store secrets and encryption keys securely, right in your database.',
          icon: KeyRound,
        },
        {
          id: 'fdw',
          title: 'Foreign Data Wrappers',
          description:
            'Query BigQuery, Redshift, MySQL, and external APIs as if they were local tables.',
          icon: Cable,
        },
        {
          id: 'database-webhooks',
          title: 'Database webhooks',
          description:
            'Trigger functions and external services automatically when your data changes.',
          icon: Webhook,
        },
        {
          id: 'mcp-server',
          title: 'MCP Server and AI Assistant',
          description: 'Connect Cursor, Claude, and other AI tools directly to your database.',
          icon: Bot,
        },
      ],
    },
    resultsSection: {
      id: 'performance',
      heading: (
        <>
          Top performance,
          <br />
          at any scale
        </>
      ),
      subheading:
        'Build on Postgres and inspect your schema, data, and project configuration in Studio.',
      highlights: [
        {
          heading: 'Postgres',
          subheading: 'Query your data with SQL',
        },
        {
          heading: 'Postgres performance gains',
          subheading: 'Standard SQL tools',
        },
      ],
    },
    performanceGrid: {
      id: 'performance-features',
      features: [
        {
          id: 'postgres-core',
          title: 'Postgres at its core',
          description:
            'ACID-compliant and battle-tested, trusted by startups and enterprises alike.',
          icon: Database,
        },
        {
          id: 'scaling',
          title: 'Vertical and horizontal scaling',
          description: 'Scale compute and storage independently, with support for project settings.',
          icon: Scaling,
        },
        {
          id: 'high-performance-disk',
          title: 'High-performance disk',
          description: 'Fast, configurable storage tuned for demanding workloads.',
          icon: HardDrive,
        },
        {
          id: 'multi-region',
          title: 'Multi-region deployments',
          description:
            'Place project settings close to your users for global availability and low latency.',
          icon: Globe,
        },
        {
          id: 'high-availability',
          title: 'High availability',
          description: 'Automatic failover and redundancy for mission-critical applications.',
          icon: ShieldCheck,
        },
        {
          id: 'pitr-backups',
          title: 'Backups and automatic backups',
          description: 'Recover quickly from any failure or mistake.',
          icon: DatabaseBackup,
        },
        {
          id: 'multigres',
          title: 'Multigres is coming',
          description: (
            <>
              Learn more about{' '}
              <a
                href="https://www.multigres.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline hover:text-primary transition-colors"
              >
                Multigres
              </a>{' '}
              and the performance benefits you&apos;ll get when it ships.
            </>
          ),
          icon: Sparkles,
        },
      ],
    },
    securitySection: {
      id: 'security',
      label: 'Security',
      heading:
        'Postgres is trusted for medical records, missions to the moon, and everything in between',
      subheading:
        'Keep your data secure with project access controls. Your data is encrypted at rest and in transit, with built-in tools for monitoring and managing security threats.',
      features: [
        {
          icon: ShieldCheck,
          heading: 'Project access controls',
        },
        {
          icon: HeartPulse,
          heading: 'Project permissions',
        },
        {
          icon: Lock,
          heading: 'Encryption at rest and in transit',
        },
        {
          icon: LockKeyhole,
          heading: 'SSL enforcement',
        },
        {
          icon: UserX,
          heading: 'Network restrictions',
        },
        {
          icon: Users,
          heading: 'Row Level Security and Role-Based Access Control',
        },
        {
          icon: List,
          heading: 'Database audit logs',
        },
        {
          icon: Lightbulb,
          heading: 'Security Advisors',
        },
        {
          icon: KeyRound,
          heading: 'Multi-factor authentication',
        },
        {
          icon: ShieldAlert,
          heading: 'DDoS protection and vulnerability management',
        },
      ],
      cta: {
        label: 'Learn about security',
        url: '/security',
      },
    },
    platformUpsell: {
      id: 'platform-upsell',
      title: <>Postgres now. The rest of the backend when you want it.</>,
      subtitle:
        'Start with Postgres and use Studio to manage your database project.',
      primaryCta: {
        label: 'Explore the full platform',
        url: '/',
      },
    },
    platformStarterSection: {
      id: 'platform-starter',
      heading: (
        <>
          <span className="text-foreground block">Choose your platform</span> to get started in
          seconds
        </>
      ),
      headingRight: (
        <>
          Or, start with <span className="text-foreground">Openstead AI Prompts</span>{' '}
          <Sparkles size={24} className="inline text-foreground" />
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
    mcp: {
      id: 'mcp',
      heading: (
        <div className="text-foreground-lighter">
          Openstead works seamlessly with{' '}
          <span className="text-foreground">your favorite AI code editor</span>
        </div>
      ),
      ctaLabel: 'Connect your AI tools',
      documentationLink: 'https://github.com/opensteadhq/studio-mcp/tree/main/openstead',
      frameworks: editors,
      apiExamples: [
        { lang: 'json', title: 'Cursor', code: `{
  "mcpServers": {
    "openstead": {
      "url": "https://openstead-studio.onrender.com/api/platform/projects/<project-ref>/mcp",
      "headers": { "Authorization": "Bearer <studio-token>" }
    }
  }
}` },
        { lang: 'bash', title: 'Codex', code: `export OPENSTEAD_STUDIO_TOKEN=<studio-token>
codex mcp add openstead --url "https://openstead-studio.onrender.com/api/platform/projects/<project-ref>/mcp" --bearer-token-env-var OPENSTEAD_STUDIO_TOKEN` },
      ],
    },
  }
}

export default data
