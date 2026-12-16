import { ArrowUpRight, LifeBuoy, Mail, ShieldAlert } from 'lucide-react'

const data = {
  meta_title: 'Help & Support | Openstead',
  meta_description: 'Get help with your Openstead account, billing, and projects.',
  hero: { h1: 'Support', title: 'Hello, how can we help?' },
  cards: [
    {
      title: 'Knowledge Base',
      paragraph: 'Find answers to common questions about Openstead.',
      links: [{ label: 'Browse articles', link: '/kb', icon: <LifeBuoy />, type: 'secondary' }],
      className: 'col-span-full xl:col-span-1',
    },
    {
      title: 'Support tickets',
      paragraph: 'Get help with an account, billing, or project issue in Openstead Studio.',
      links: [{ label: 'Open a ticket', link: '/support/new', icon: <ArrowUpRight />, type: 'default' }],
    },
    {
      title: 'Security reports',
      paragraph: 'Report a suspected vulnerability to the Openstead security team.',
      links: [{ label: 'Email security', link: 'mailto:security@openstead.tech', icon: <ShieldAlert />, type: 'default' }],
    },
  ],
  banner: {
    title: 'Can’t find what you’re looking for?',
    paragraph: <p className="text-foreground-light">Contact Openstead and we’ll help direct your request.</p>,
    links: [
      { label: 'Contact us', link: '/contact-us', icon: <Mail />, type: 'default' },
      { label: 'Open support ticket', link: '/support/new', icon: <ArrowUpRight />, type: 'text' },
    ],
  },
}

export default data
