import dynamic from 'next/dynamic'
import { NextSeo } from 'next-seo'

import Layout from 'components/Layouts/Default'
import ProductHeader from 'components/Sections/ProductHeader2'
import SolutionsStickyNav from 'components/SolutionsStickyNav'
import { getSkillContent, type SkillKey } from 'data/solutions/openstead-skills'
import { Solutions } from 'data/Solutions'

const FeaturesSection = dynamic(() => import('components/Solutions/FeaturesSection'))
const PlatformSection = dynamic(() => import('components/Solutions/PlatformSection'))
const TwoColumnsSection = dynamic(() => import('components/Solutions/TwoColumnsSection'))

export default function OpensteadSkillPage({ skill }: { skill: SkillKey }) {
  const content = getSkillContent(skill)

  return (
    <>
      <NextSeo
        title={content.metadata.metaTitle}
        description={content.metadata.metaDescription}
        openGraph={{
          title: content.metadata.metaTitle,
          description: content.metadata.metaDescription,
          url: `https://openstead.tech/solutions/${skill}`,
        }}
      />
      <Layout className="overflow-visible">
        <SolutionsStickyNav activeItem={skill as Solutions} type="skill-based" />
        <ProductHeader
          {...content.heroSection}
          className="[&_h1]:2xl:text-5xl! bg-default border-0 lg:pb-16 [&_.ph-footer]:mt-0 [&_.ph-footer]:lg:mt-16 [&_.ph-footer]:xl:mt-32"
          sectionContainerClassName="lg:gap-4"
        />
        <FeaturesSection {...content.why} />
        <PlatformSection {...content.platform} />
        <TwoColumnsSection {...content.starter} />
      </Layout>
    </>
  )
}
