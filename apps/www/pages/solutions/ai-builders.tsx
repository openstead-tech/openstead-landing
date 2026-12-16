import { NextPage } from 'next'
import dynamic from 'next/dynamic'
import { NextSeo } from 'next-seo'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

import Layout from 'components/Layouts/Default'
import ProductHeader from 'components/Sections/ProductHeader2'
import SolutionsStickyNav from 'components/SolutionsStickyNav'

import content from 'data/solutions/ai-builders'
import { Solutions } from 'data/Solutions'

const FeaturesSection = dynamic(() => import('components/Solutions/FeaturesSection'))
const FeaturesGrid = dynamic(() => import('components/Solutions/FeaturesGrid'))
const CTAForm = dynamic(() => import('components/Solutions/CTAForm'))

const Enterprise: NextPage = () => {
  const { asPath } = useRouter()

  useEffect(() => {
    const hash = asPath.split('#')[1]
    if (!hash) return

    setTimeout(() => {
      const element = document.getElementById(hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }, [asPath])

  return (
    <>
      <NextSeo
        title={content.metadata.metaTitle}
        description={content.metadata.metaDescription}
        openGraph={{
          title: content.metadata.metaTitle,
          description: content.metadata.metaDescription,
          url: 'https://openstead.tech/solutions/ai-builders',
          images: [
            {
              url: 'https://openstead.tech/brand-assets/openstead-mark.svg',
            },
          ],
        }}
      />
      <Layout className="overflow-visible">
        <SolutionsStickyNav activeItem={Solutions.aiBuilders} type="skill-based" />
        <ProductHeader
          {...content.heroSection}
          className="[&_h1]:2xl:text-5xl! bg-default border-0 lg:pb-8 [&_.ph-footer]:mt-0 [&_.ph-footer]:lg:mt-16 [&_.ph-footer]:xl:mt-32"
          sectionContainerClassName="lg:gap-4"
        />
        <FeaturesSection {...content.why} />
        <FeaturesGrid {...content.features} />
        <CTAForm variant="ai-builders" />
      </Layout>
    </>
  )
}

export default Enterprise
