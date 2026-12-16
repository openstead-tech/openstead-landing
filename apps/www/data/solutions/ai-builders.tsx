import { DASHBOARD_SIGN_UP_URL } from '@/lib/dashboard-links'
import { Blocks, Code2, Database, Globe2, KeyRound, Layers3, Rocket, Timer } from 'lucide-react'

import type { FeaturesSection, HeroSection, Metadata } from './solutions.utils'

const data: {
  metadata: Metadata
  heroSection: HeroSection
  why: FeaturesSection
  features: FeaturesSection
} = {
  metadata: {
    metaTitle: 'Openstead for AI Builders',
    metaDescription:
      'Build AI applications with a Postgres project, project APIs, and an Openstead Studio workspace.',
  },
  heroSection: {
    id: 'hero',
    title: 'AI Builders',
    h1: <>Openstead for AI Builders</>,
    subheader: [
      <>
        Give your AI application a place to store data and manage its backend. Create a Postgres
        project, find its connection details in Studio, and connect it to the tools you already use.
      </>,
    ],
    image: undefined,
    ctas: [
      { label: 'Start your project', href: DASHBOARD_SIGN_UP_URL, type: 'primary' },
      {
        label: 'Talk to partnerships',
        href: '/solutions/ai-builders#talk-to-partnerships-team',
        type: 'default',
      },
    ],
  },
  why: {
    id: 'why-openstead',
    label: '',
    heading: <>Why build with <span className="text-foreground">Openstead</span></>,
    features: [
      {
        id: 'get-started',
        icon: Timer,
        heading: 'Start with a project',
        subheading:
          'Create a project in Openstead Studio and work with its database and connection details from one dashboard.',
      },
      {
        id: 'postgres',
        icon: Database,
        heading: 'Use Postgres',
        subheading:
          'Store application records in Postgres and use the database tools in Studio as your app develops.',
      },
      {
        id: 'tools',
        icon: Code2,
        heading: 'Bring your own tools',
        subheading:
          'Connect your application through its project URL and keys. Keep your framework and AI model choices in your hands.',
      },
    ],
  },
  features: {
    id: 'openstead-for-builders',
    heading: <span className="text-foreground">A backend for the apps you build</span>,
    subheading:
      'The project essentials are together in Studio. Explore the parts you need as your application grows.',
    features: [
      {
        id: 'postgres', icon: Database, heading: 'Postgres database',
        subheading: 'Keep user, product, and application data in a Postgres project.',
      },
      {
        id: 'pricing', icon: Layers3, heading: 'Project plans',
        subheading: 'Review the available plan and usage details before putting an application into production.',
      },
      {
        id: 'mgmt-api', icon: KeyRound, heading: 'Project access',
        subheading: 'Find the project URL and keys needed to connect your application.',
      },
      {
        id: 'branching', icon: Code2, heading: 'Your development workflow',
        subheading: 'Build in your own repository and connect your app to its Openstead project.',
      },
      {
        id: 'claim-flow', icon: Rocket, heading: 'From idea to application',
        subheading: 'Create your project, connect your code, and test your application against its backend.',
      },
      {
        id: 'platform-kit', icon: Blocks, heading: 'Choose your stack',
        subheading: 'Use the framework, editor, and AI provider that suit your product.',
      },
      {
        id: 'nano-instances', icon: Globe2, heading: 'Hosted project location',
        subheading: 'See the current hosted project region and its data-location details on our Regions page.',
      },
    ],
  },
}

export default data
