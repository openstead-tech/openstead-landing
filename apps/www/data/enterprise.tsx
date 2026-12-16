import {
  Activity,
  ArrowLeftRight,
  ClipboardCheck,
  Database,
  FolderLock,
  Globe2,
  KeyRound,
  LayoutList,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react'
import RequestADemoForm from 'components/Forms/RequestADemoForm'

export default {
  metadata: {
    metaTitle: 'Openstead for Enterprise',
    metaDescription: 'Explore Postgres projects and Studio workflows for your organization.',
  },
  heroSection: {
    id: 'hero',
    title: 'Openstead for Enterprise',
    h1: <><span className="block">Build with Openstead</span> across your organization</>,
    subheader: [<>Bring your team together around Postgres projects, data, and project settings in Openstead Studio. Talk with us about your requirements.</>],
    image: <RequestADemoForm />,
    logos: [],
  },
  'use-cases': {
    id: 'use-cases',
    label: <>Build with Openstead</>,
    heading: <>Bring ideas into one workspace</>,
    stories: [
      { icon: '/brand-assets/openstead-mark.svg', url: '/solutions/innovation-teams', heading: 'Explore an idea', subheading: 'Create a project and give your prototype a Postgres database.' },
      { icon: '/brand-assets/openstead-mark.svg', url: '/solutions/developers', heading: 'Build with your team', subheading: 'Inspect schema and data with the familiar Studio tools.' },
      { icon: '/brand-assets/openstead-mark.svg', url: '/support', heading: 'Plan the next step', subheading: 'Review your project requirements with Openstead.' },
    ],
    highlights: [
      { icon: Database, heading: 'Postgres', subheading: 'Work with SQL and standard Postgres tools.', url: '/solutions/postgres-developers' },
      { icon: LayoutList, heading: 'Studio', subheading: 'Keep schema, data, and settings together.', url: '/solutions/developers' },
      { icon: Users, heading: 'Team access', subheading: 'Review who can work in each project.', url: '/support' },
      { icon: ArrowLeftRight, heading: 'Open tools', subheading: 'Connect the tools your team already uses.', url: '/support' },
    ],
  },
  performance: {
    id: 'performance',
    heading: <>A foundation for <br /> your data</>,
    subheading: 'Build on Postgres and use Studio to inspect your project as it develops.',
    highlights: [
      { heading: 'Postgres', subheading: 'Query your data with SQL' },
      { heading: 'Studio', subheading: 'Manage your project in one place' },
    ],
  },
  security: {
    id: 'security',
    label: 'Security',
    heading: <>Keep project access in view</>,
    subheading: 'Review authentication, access, and project configuration in Studio. Contact us for a review of requirements specific to your organization.',
    cta: { label: 'Learn more about Security', url: '/security' },
    features: [
      { icon: ShieldCheck, heading: 'Project access controls' },
      { icon: Activity, heading: 'Security review' },
      { icon: KeyRound, heading: 'API keys' },
      { icon: Lock, heading: 'Authentication settings' },
      { icon: ClipboardCheck, heading: 'Configuration review' },
      { icon: Users, heading: 'Team permissions' },
      { icon: LayoutList, heading: 'Project settings' },
      { icon: Database, heading: 'Database access' },
      { icon: FolderLock, heading: 'Storage settings' },
      { icon: Globe2, heading: 'Network configuration' },
    ],
  },
  support: {
    id: 'support',
    label: 'Support',
    heading: <>Get help planning <br /> your project</>,
    features: [
      { icon: Globe2, heading: 'Talk through requirements', subheading: 'Tell us about your use case, region, and data requirements.' },
      { icon: Users, heading: 'Project guidance', subheading: 'Discuss setup and access with the Openstead team.' },
      { icon: ArrowLeftRight, heading: 'Migration planning', subheading: 'Review the steps for moving an existing Postgres workload.' },
    ],
  },
  quote: {
    id: 'quote',
    quote: {
      text: 'Start with a Postgres project and bring your team into the same Studio workspace.',
      author: 'Openstead Inc.',
      role: 'Product guide',
      link: '/support',
    },
  },
  'request-a-demo': {
    id: 'request-a-demo',
    heading: 'Request a demo',
    subheading: 'Tell us what you are building and what your team needs from Openstead.',
    quote: { text: 'Discuss your project with the Openstead team.', author: 'Openstead Inc.', logo: '', company: 'Openstead' },
  },
}
