import Link from 'next/link'

import SectionContainer from '@/components/Layouts/SectionContainer'

const paths = [
  {
    number: '01',
    title: 'Start with Postgres',
    description: 'Create a managed database and work with your schema, tables, and SQL in Studio.',
    href: '/database',
    action: 'Explore Database',
  },
  {
    number: '02',
    title: 'Connect your application',
    description: 'Use a project URL and publishable key to connect your app to Openstead.',
    href: 'https://openstead-studio.onrender.com/',
    action: 'Open Studio',
  },
  {
    number: '03',
    title: 'Add what you need',
    description: 'Bring authentication, storage, and other services into the same project as you grow.',
    href: '/auth',
    action: 'Explore products',
  },
]

export function BuildPathsSection() {
  return (
    <SectionContainer className="py-24!">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm text-primary">BUILD WITH OPENSTEAD</p>
        <h2 className="text-2xl md:text-4xl text-foreground">From a database to your next application</h2>
        <p className="mt-4 text-foreground-lighter">Start with what your project needs today. Add more as the work takes shape.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {paths.map((path) => (
          <Link key={path.number} href={path.href} className="group flex min-h-64 flex-col rounded-lg border border-border bg-surface-75 p-6 transition-colors hover:bg-surface-100">
            <span className="font-mono text-xs text-foreground-muted">{path.number}</span>
            <h3 className="mt-8 text-xl text-foreground">{path.title}</h3>
            <p className="mt-3 text-sm leading-6 text-foreground-lighter">{path.description}</p>
            <span className="mt-auto pt-8 text-sm text-primary group-hover:underline">{path.action} ↗</span>
          </Link>
        ))}
      </div>
    </SectionContainer>
  )
}
