import CTABanner from '~/components/CTABanner'
import DefaultLayout from '~/components/Layouts/Default'
import SectionContainer from '~/components/Layouts/SectionContainer'
import SectionHeading from '~/components/Layouts/SectionHeading'
import { DOCUMENTS, RESIDENCY_ROWS } from '~/components/Regions/Regions.constants'
import { RegionsExplorer } from '~/components/Regions/RegionsExplorer'
import ProductHeaderCentered from '~/components/Sections/ProductHeaderCentered'
import { ArrowUpRight, FileText } from 'lucide-react'
import { NextSeo } from 'next-seo'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Badge } from 'ui'
import { Admonition } from 'ui-patterns/Admonition'

const RESIDENCY_BADGE_VARIANTS = {
  'In region': 'success',
  'Your choice': 'default',
  Global: 'warning',
} as const

const RegionsPage = () => {
  const router = useRouter()
  const meta_title = 'Regions | Openstead'
  const meta_description = 'Explore the current Openstead project location.'

  return (
    <>
      <NextSeo
        title={meta_title}
        description={meta_description}
        openGraph={{
          title: meta_title,
          description: meta_description,
          url: `https://openstead.tech${router.pathname}`,
          images: [
            {
              url: 'https://openstead.tech/brand-assets/openstead-mark.svg',
            },
          ],
        }}
      />
      <DefaultLayout>
        <SectionContainer className="pb-0! md:pb-0! lg:pb-0!">
          <ProductHeaderCentered
            title="Available Regions"
            h1={
              <>
                Project regions.
                <br /> See where projects run.
              </>
            }
            subheader="Check your project in Openstead Studio for its assigned location."
            cta={{ label: 'Open Studio', link: 'https://openstead-studio.onrender.com/' }}
            secondaryCta={{ label: 'Security', link: '/security' }}
          />
        </SectionContainer>

        <SectionContainer className="flex flex-col gap-8 lg:gap-12">
          <RegionsExplorer />
        </SectionContainer>

        <SectionContainer className="pt-0! flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col gap-8">
            <SectionHeading
              title="Project location"
              description="Location details are shown with each project in Openstead Studio."
            />
            <div className="border-t border-muted">
              {RESIDENCY_ROWS.length === 0 && <p className="py-4 text-sm text-foreground-light">We will publish verified location and residency details here as they become available.</p>}
              {RESIDENCY_ROWS.map((row) => (
                <div
                  key={row.component}
                  className="grid grid-cols-1 items-baseline gap-2 border-b border-muted py-4 md:grid-cols-[1.5fr_7rem_2fr] md:gap-6"
                >
                  <span className="text-sm text-foreground">{row.component}</span>
                  <div className="flex items-baseline gap-3 md:contents">
                    <Badge
                      variant={RESIDENCY_BADGE_VARIANTS[row.status]}
                      className="shrink-0 justify-self-start"
                    >
                      {row.status}
                    </Badge>
                    <span className="text-sm text-foreground-light">{row.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Admonition type="caution" title="Need another location?">
            <p>Contact support before relying on a particular data residency requirement.</p>
          </Admonition>
        </SectionContainer>

        <SectionContainer className="pt-0! flex flex-col gap-8 lg:gap-12">
          <SectionHeading
            title="Documents"
            description="Information about Openstead privacy and security."
          />
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
            {DOCUMENTS.map((doc) => {
              const isExternal = doc.href.startsWith('http')

              return (
                <Link
                  key={doc.href}
                  href={doc.href}
                  className="group flex items-start gap-3 bg-background p-6 transition-colors hover:bg-surface-100"
                >
                  <FileText size={16} className="mt-0.5 shrink-0 text-foreground-muted" />
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-1 text-sm text-foreground">
                      {doc.label}
                      {isExternal && (
                        <ArrowUpRight
                          size={14}
                          className="text-foreground-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      )}
                    </span>
                    <span className="text-sm text-foreground-lighter">{doc.description}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </SectionContainer>

        <CTABanner />
      </DefaultLayout>
    </>
  )
}

export default RegionsPage
