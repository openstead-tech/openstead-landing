import { ArrowRight, ArrowUpRight, Database, FileText, Globe, Key, Plug, Puzzle, Webhook } from 'lucide-react'
import { PARTNER_TYPES } from '@/components/Partners/PartnerIntakeForm.fields'

export const PARTNER_FORM_ANCHOR = '#become-a-partner'

const partnersPageData = {
  metaTitle: 'Partner with Openstead',
  metaDescription: 'Explore ways to build with Openstead.',
  heroSection: {
    title: 'Partners',
    h1: <>Build with Openstead. Reach developers building their next product.</>,
    subheader: <>Ship integrations and offer services that help businesses build on Openstead.</>,
    cta: { label: 'Apply as a Partner', link: PARTNER_FORM_ANCHOR },
    secondaryCta: { label: 'Partner Catalog', link: '/partners/catalog', icon: <ArrowRight strokeWidth={1.5} /> },
  },
  reasonsSection: {
    eyebrow: 'Why partner',
    title: 'Three reasons to partner with Openstead',
    description: 'A growing developer audience, the extensibility of Postgres, and a partner program built around useful integrations.',
  },
  reasons: [
    { title: 'Distribution', description: 'Your product, in front of developers already building and shipping on Openstead.' },
    { title: 'Technical fit', description: 'Openstead projects use Postgres and standard interfaces, giving your integration a familiar foundation.' },
    { title: 'Trust', description: 'We want the catalog to feature integrations that actually work and service providers customers can rely on.' },
  ],
  waysToPartner: {
    title: 'Ways to partner',
    tiers: [
      { title: 'Integration Partner', description: 'You have built something that works with Openstead: a tool, extension, connector, or service. Apply to discuss a listing and how to introduce it to developers composing their stack.', bestFor: 'Developer tools, SaaS products, hosting, observability, auth, billing, and other products developers add to a Postgres project.', cta: { label: 'Apply as Integration Partner', link: `?partner_type=${encodeURIComponent(PARTNER_TYPES.technology)}${PARTNER_FORM_ANCHOR}` } },
      { title: 'Solution Partner', description: 'You build on Openstead on behalf of clients.', bestFor: 'Agencies, consultancies, and service providers.', cta: { label: 'Apply as Solution Partner', link: `?partner_type=${encodeURIComponent(PARTNER_TYPES.solutions)}${PARTNER_FORM_ANCHOR}` } },
    ],
  },
  benefits: {
    title: 'What an Openstead partnership can offer',
    description: 'Open to companies building real integrations on Postgres.',
    items: [
      <><strong className="block text-foreground font-normal">A listing in the Partner Catalog:</strong> A searchable place for developers evaluating tools once listings open.</>,
      <><strong className="block text-foreground font-normal">Co-marketing:</strong> Discuss opportunities across Openstead's blog, social channels, and community when an integration is ready.</>,
      <><strong className="block text-foreground font-normal">A direct line to the product team:</strong> Work through technical requirements with the people building Openstead.</>,
      <><strong className="block text-foreground font-normal">Something your sales team can use:</strong> A clear integration listing customers can review when evaluating your product.</>,
    ],
  },
  howToApply: {
    title: 'Ways to apply',
    steps: [
      { title: 'Apply', description: "Tell us what you build, who it's for, and how it connects to Openstead." },
      { title: 'Review', description: 'We review each application and contact teams where there is a good fit.' },
      { title: 'Launch', description: 'Work together on the listing, integration, and launch plan once approved.' },
    ],
    cta: { label: 'Apply to partner with Openstead', link: PARTNER_FORM_ANCHOR },
  },
  featuredPartners: { title: 'In good company', description: 'The Openstead partner catalog is being prepared. Apply to be considered for the first listings.', leadSlugs: [] as string[] },
  integrationOptions: {
    title: 'Ways you can integrate with Openstead',
    options: [
      { title: 'OAuth App', description: 'Explore an authorized connection to Openstead accounts and projects.', href: PARTNER_FORM_ANCHOR, icon: <Key size={18} strokeWidth={1.5} /> },
      { title: 'Management API', description: 'Discuss programmatic project management and deployments.', href: PARTNER_FORM_ANCHOR, icon: <Globe size={18} strokeWidth={1.5} /> },
      { title: 'Foreign Data Wrapper', description: 'Explore exposing external data as Postgres tables.', href: PARTNER_FORM_ANCHOR, icon: <Database size={18} strokeWidth={1.5} /> },
      { title: 'Postgres extension', description: 'Discuss extensions for Openstead Postgres projects.', href: PARTNER_FORM_ANCHOR, icon: <Puzzle size={18} strokeWidth={1.5} /> },
      { title: 'Log drains', description: 'Explore sending project logs to external tools.', href: PARTNER_FORM_ANCHOR, icon: <FileText size={18} strokeWidth={1.5} /> },
      { title: 'Auth provider', description: 'Discuss connecting an external identity provider.', href: PARTNER_FORM_ANCHOR, icon: <Plug size={18} strokeWidth={1.5} /> },
      { title: 'Postgres connection', description: 'Connect tools that speak Postgres to a Postgres database.', href: PARTNER_FORM_ANCHOR, icon: <Webhook size={18} strokeWidth={1.5} /> },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { question: 'Is there a fee to be listed?', answer: 'No. The partner catalog is free.' },
      { question: 'Can I get in touch before my integration is ready?', answer: 'Yes. Tell us what you are building and where you are in the process.' },
      { question: 'How long is review?', answer: 'We review applications individually and will contact you if there is a good fit. We do not promise a fixed review time.' },
      { question: 'What’s the difference between an Integration Partner and a Solution Partner?', answer: 'Integration partners build products that connect with Openstead. Solution partners are agencies or consultancies that build for clients.' },
      { question: 'Do I need to be an Openstead customer?', answer: 'No. Tell us how your product or service would help Openstead customers.' },
    ],
  },
  finalCta: { title: 'Partner with Openstead.', cta: { label: 'Contact us', link: '/contact-us' }, icon: <ArrowUpRight strokeWidth={1.5} /> },
}

export type PARTNER_TIER = {
  title: string
  description: React.ReactNode
  bestFor: string
  whatYouGet?: string
  timeToLaunch?: string
  cta?: { label: string; link: string; icon?: React.ReactNode }
}

export default partnersPageData
