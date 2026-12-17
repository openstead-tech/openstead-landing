'use client'

import getContent from '~/data/home/content'
import dynamic from 'next/dynamic'

import { BuiltWithSupabaseSection } from './BuiltWithSupabaseSection'
import { CustomerStoriesSection } from './CustomerStoriesSection'
import { CommunityResourcesSection } from './CommunityResourcesSection'
import { Hero } from './Hero'

const Products = dynamic(() => import('@/components/Products/index'))
const CTASection = dynamic(() => import('./CTASection').then((mod) => mod.CTASection))
const DashboardFeaturesSection = dynamic(() =>
  import('./DashboardFeaturesSection').then((mod) => mod.DashboardFeaturesSection)
)
const LogosGrid = dynamic(() => import('./LogosGrid').then((mod) => mod.LogosGrid))

export function HomeContent({ frameworksSlot }: { frameworksSlot: React.ReactNode }) {
  const content = getContent()

  return (
    <>
      <header>
        <Hero />
      </header>
      <section id="products" className="relative">
        <Products {...content.productsSection} />
      </section>
      <section id="social-proof">
        <LogosGrid />
      </section>
      <section id="dashboard" className="border-b border-border">
        <DashboardFeaturesSection {...content.dashboardFeatures} />
      </section>
      <section id="frameworks">{frameworksSlot}</section>
      <section id="examples" className="border-b border-border">
        <BuiltWithSupabaseSection />
      </section>
      <section id="build-paths">
        <CustomerStoriesSection />
      </section>
      <section id="community">
        <CommunityResourcesSection />
      </section>
      <section id="cta">
        <CTASection />
      </section>
    </>
  )
}
