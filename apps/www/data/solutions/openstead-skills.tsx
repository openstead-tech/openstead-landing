import type { PlatformSectionProps } from '@/components/Solutions/PlatformSection'
import type { TwoColumnsSectionProps } from '@/components/Solutions/TwoColumnsSection'
import type { FeaturesSection, HeroSection, Metadata } from './solutions.utils'
import { Code2, Database, KeyRound, Layers3, Rocket } from 'lucide-react'

export const STUDIO_URL = 'https://openstead-studio.onrender.com/'

export type SkillKey = 'no-code' | 'beginners' | 'developers' | 'postgres-developers' | 'vibe-coders'

type SkillContent = {
  metadata: Metadata
  heroSection: HeroSection
  why: FeaturesSection
  platform: PlatformSectionProps
  starter: TwoColumnsSectionProps
}

const copy: Record<SkillKey, {
  label: string
  headline: string
  intro: string
  why: string
  benefits: [string, string, string]
  workflow: [string, string, string]
  prompts: [string, string, string, string]
}> = {
  'no-code': {
    label: 'No Code',
    headline: 'A backend for the app you have in mind.',
    intro: 'Use Openstead Studio to create a Postgres project, then connect a no-code tool that supports external APIs or Postgres. Check your tool’s connector requirements before you start.',
    why: 'Keep your application data in a project you can inspect and manage.',
    benefits: ['Create a Postgres project', 'Find connection details in Studio', 'Work with your preferred app builder'],
    workflow: ['Create your project', 'Connect a compatible builder', 'Test access before publishing'],
    prompts: [
      'Create an Openstead project for this app and note its project URL.',
      'Check whether my builder supports a Postgres or REST API connection.',
      'Keep privileged project keys on the server, never in a public client.',
      'Test a read and write using a disposable record before launch.',
    ],
  },
  beginners: {
    label: 'Beginners',
    headline: 'Learn by building with Postgres.',
    intro: 'Start with a project in Openstead Studio. Explore tables, learn how application data is stored, and connect your first app when you are ready.',
    why: 'See the backend as you learn, one project at a time.',
    benefits: ['Explore tables in Studio', 'Learn with a real Postgres database', 'Connect an app when you are ready'],
    workflow: ['Create a project', 'Make a table and add test data', 'Connect your first application'],
    prompts: [
      'Explain a simple Postgres table for a task list.',
      'Show me how to add a few test rows and read them back.',
      'Explain the difference between a public key and a privileged key.',
      'Help me check who can read and change each row.',
    ],
  },
  developers: {
    label: 'Developers',
    headline: 'Build on a Postgres foundation.',
    intro: 'Create a project, inspect its database and API details in Studio, and connect your own application stack. Keep control of your code and data model.',
    why: 'Use familiar database tools and an application stack you choose.',
    benefits: ['Work with Postgres', 'Use project connection details', 'Review access before release'],
    workflow: ['Model your data', 'Connect your application', 'Validate permissions and queries'],
    prompts: [
      'Design a small Postgres schema for my application.',
      'List the environment variables my server needs to connect securely.',
      'Review database permissions before I expose an API.',
      'Write a migration plan for a schema change with existing data.',
    ],
  },
  'postgres-developers': {
    label: 'Postgres Devs',
    headline: 'Postgres for the work you know.',
    intro: 'Work with a Postgres project in Openstead Studio. Inspect tables and connection information, and bring your own SQL workflow and application code.',
    why: 'Keep Postgres at the center of your application.',
    benefits: ['Use SQL and familiar Postgres concepts', 'Inspect project data in Studio', 'Control your schema and access rules'],
    workflow: ['Create a Postgres project', 'Apply and review schema changes', 'Connect your application'],
    prompts: [
      'Review this Postgres schema for missing indexes.',
      'Plan a safe migration for a populated table.',
      'Explain which roles need access to this table.',
      'Help me test a query before using it in production.',
    ],
  },
  'vibe-coders': {
    label: 'Vibe Coders',
    headline: 'Give your generated app a real backend.',
    intro: 'Use your favorite AI coding tool to make the app, then connect it to an Openstead Postgres project. Review generated schema and access rules before launch.',
    why: 'Move from a generated interface to application data you can inspect.',
    benefits: ['Start with your AI coding tool', 'Add a Postgres project', 'Check generated access rules'],
    workflow: ['Generate the app', 'Create and connect a project', 'Test the data path and permissions'],
    prompts: [
      'Connect this app to an Openstead Postgres project using server-side environment variables.',
      'Show the SQL migration before applying it.',
      'Do not put privileged project keys in browser code.',
      'Test the main user flow with sample data and explain any failure.',
    ],
  },
}

export function getSkillContent(key: SkillKey): SkillContent {
  const item = copy[key]
  return {
    metadata: {
      metaTitle: `Openstead for ${item.label}`,
      metaDescription: item.intro,
    },
    heroSection: {
      id: 'hero', title: item.label, h1: <>{item.headline}</>, subheader: [<>{item.intro}</>],
      image: undefined,
      ctas: [
        { label: 'Open Studio', href: STUDIO_URL, type: 'primary' },
        { label: 'See project regions', href: '/regions', type: 'default' },
      ],
    },
    why: {
      id: 'why-openstead', label: '',
      heading: <>Why build with <span className="text-foreground">Openstead</span></>,
      subheading: item.why,
      features: [
        { id: 'database', icon: Database, heading: item.benefits[0], subheading: item.workflow[0] },
        { id: 'studio', icon: Layers3, heading: item.benefits[1], subheading: item.workflow[1] },
        { id: 'application', icon: Code2, heading: item.benefits[2], subheading: item.workflow[2] },
      ],
    },
    platform: {
      id: 'openstead-project',
      title: <>Build on a <span className="text-foreground">Postgres project</span></>,
      subheading: 'The same Studio project can support your application as you develop it.',
      features: [
        { id: 'database', title: 'Database', icon: <Database size={18} />, subheading: 'Create tables and manage application data in Postgres.' },
        { id: 'access', title: 'Project access', icon: <KeyRound size={18} />, subheading: 'Find project connection details and handle keys with care.' },
        { id: 'workflow', title: 'Your workflow', icon: <Rocket size={18} />, subheading: 'Connect a compatible tool or your own application code.' },
      ],
    },
    starter: {
      id: 'get-started',
      heading: <>Start with <span className="text-foreground">a clear first step</span></>,
      subheading: 'Use these prompts as a checklist in your editor or AI coding tool. Review the generated code and settings before you publish.',
      headingRight: 'Prompts to get moving',
      aiPrompts: item.prompts.map((prompt, index) => ({
        id: `${key}-${index}`, title: `Step ${index + 1}`, code: prompt, language: 'text', copyable: true,
      })),
    },
  }
}
