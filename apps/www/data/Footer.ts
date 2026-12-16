import {
  appTypeSolutions,
  migrationSolutions,
  skillBasedSolutions,
  useCaseSolutions,
} from 'data/Solutions'

const footerData = [
  {
    title: 'Product',
    links: [
      {
        text: 'Pricing',
        url: '/pricing',
      },
      {
        text: 'Database',
        url: '/database',
      },
      {
        text: 'Auth',
        url: '/auth',
      },
      {
        text: 'Functions',
        url: '/edge-functions',
      },
      {
        text: 'Compute',
        url: '/compute',
      },
      {
        text: 'Realtime',
        url: '/realtime',
      },
      {
        text: 'Storage',
        url: '/storage',
      },
      {
        text: 'Vector',
        url: '/modules/vector',
      },
      {
        text: 'Cron',
        url: '/modules/cron',
      },
      {
        text: 'Feature Catalog',
        url: '/features',
      },
      {
        text: 'Launch Week',
        url: '/launch-week',
      },
    ],
  },
  {
    title: 'Solutions',
    links: [
      ...skillBasedSolutions.solutions.map((solution) => ({
        text: solution.text,
        url: solution.url,
      })),
      ...useCaseSolutions.solutions.map((solution) => ({
        text: solution.text,
        url: solution.url,
      })),
      ...appTypeSolutions.solutions.map((solution) => ({
        text: solution.text,
        url: solution.url,
      })),
      ...migrationSolutions.solutions.map((solution) => ({
        text: solution.text,
        url: solution.url,
      })),
    ],
  },
  {
    title: 'Resources',
    links: [
      {
        text: 'Blog',
        url: '/blog',
      },
      {
        text: 'Support',
        url: '/support',
      },
      {
        text: 'Become a Partner',
        url: '/partners',
      },
      {
        text: 'Knowledge Base',
        url: '/kb',
      },
      {
        text: 'FAQs',
        url: '/kb/topics/faqs',
      },
      {
        text: 'Brand Guidelines',
        url: '/brand',
      },
      {
        text: 'Security & Compliance',
        url: '/security',
      },
      {
        text: 'Regions',
        url: '/regions',
      },
    ],
  },
  {
    title: 'Developers',
    links: [
      {
        text: 'Documentation',
        url: '/docs',
      },
      {
        text: 'Changelog',
        url: '/changelog',
      },
      {
        text: 'RSS',
        url: '/rss.xml',
      },
    ],
  },
  {
    title: 'Community',
    links: [
      {
        text: 'Events & Webinars',
        url: '/events',
      },
      {
        text: 'Openstead on GitHub',
        url: 'https://github.com/openstead-tech',
      },
    ],
  },
  {
    title: 'Company',
    links: [
      {
        text: 'Company',
        url: '/company',
      },
      {
        text: 'Careers',
        url: '/careers',
      },
      {
        text: 'Legal Hub',
        url: '/legal',
      },
      {
        text: 'Privacy Policy',
        url: '/privacy',
      },
      {
        text: 'Acceptable Use Policy',
        url: '/aup',
      },
      {
        text: 'Contact Us',
        url: '/contact-us',
      },
    ],
  },
]

export default footerData
