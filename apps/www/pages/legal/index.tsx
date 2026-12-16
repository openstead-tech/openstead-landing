import DefaultLayout from '~/components/Layouts/Default'
import SectionContainer from '~/components/Layouts/SectionContainer'
import PageHeader from '~/components/Sections/PageHeader'
import { FileText, Mail } from 'lucide-react'
import { NextSeo } from 'next-seo'

const sections = [
  {
    id: 'legal-resources',
    title: 'Customer Legal Resources',
    links: [
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Acceptable Use Policy', href: '/aup' },
      { label: 'Legal inquiries', email: 'legal@openstead.tech' },
    ],
  },
  {
    id: 'privacy-resources',
    title: 'Privacy Resources',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Privacy requests', email: 'privacy@openstead.tech' },
    ],
  },
  {
    id: 'trust-and-safety',
    title: 'Trust & Safety Resources',
    links: [
      { label: 'Report abuse', email: 'abuse@openstead.tech' },
      { label: 'Report a security issue', email: 'security@openstead.tech' },
    ],
  },
]

export default function LegalHubPage() {
  return (
    <DefaultLayout>
      <NextSeo title="Legal Hub | Openstead" description="Legal, privacy, abuse, and security resources for Openstead Inc." />
      <PageHeader
        h1="Legal Hub"
        subheader="Legal documents and resources for Openstead customers. Policies in preparation are not yet published."
      />
      <SectionContainer className="prose">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="mt-0">{section.title}</h2>
              <div className="divide-y divide-border">
                {section.links.map((link) => (
                  <div key={link.label} className="flex items-center gap-3 py-4">
                    {'email' in link ? <Mail size={15} className="shrink-0 text-foreground-muted" /> : <FileText size={15} className="shrink-0 text-foreground-muted" />}
                    {'email' in link ? (
                      <a href={`mailto:${link.email}?subject=${encodeURIComponent(`Openstead ${link.label}`)}`} className="text-foreground-light transition-colors hover:text-foreground hover:underline">
                        {link.label} · {link.email}
                      </a>
                    ) : 'href' in link ? (
                      <a href={link.href} className="text-foreground-light transition-colors hover:text-foreground hover:underline">{link.label}</a>
                    ) : (
                      <span className="text-foreground-light">{link.label} <span className="text-foreground-muted text-sm ml-2">{link.status}</span></span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </SectionContainer>
    </DefaultLayout>
  )
}
