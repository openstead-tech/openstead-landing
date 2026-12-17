import Link from 'next/link'

import SectionContainer from '@/components/Layouts/SectionContainer'

const resources = [
  { title: 'Explore the code', description: 'Browse Openstead projects and follow development on GitHub.', href: 'https://github.com/opensteadhq', action: 'Open GitHub' },
  { title: 'Follow updates', description: 'See product changes and what is coming next.', href: '/changelog', action: 'Read the changelog' },
  { title: 'Get help', description: 'Find answers and contact the team when you need a hand.', href: '/support', action: 'Visit support' },
]

export function CommunityResourcesSection() {
  return (
    <div className="border-b border-border">
      <SectionContainer className="py-24!">
        <h2 className="text-2xl md:text-4xl text-foreground">Build alongside Openstead</h2>
        <p className="mt-3 text-foreground-lighter">Explore the project, follow our progress, and find help.</p>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {resources.map((resource) => (
            <Link key={resource.title} href={resource.href} className="group rounded-lg border border-border bg-surface-75 p-6 transition-colors hover:bg-surface-100">
              <h3 className="text-lg text-foreground">{resource.title}</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-foreground-lighter">{resource.description}</p>
              <span className="mt-6 block text-sm text-primary group-hover:underline">{resource.action} ↗</span>
            </Link>
          ))}
        </div>
      </SectionContainer>
    </div>
  )
}
