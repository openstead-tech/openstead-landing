import Layout from '~/components/Layouts/Default'
import SectionContainer from '~/components/Layouts/SectionContainer'
import SectionHeader from 'components/UI/SectionHeader'
import { NextSeo } from 'next-seo'
import Link from 'next/link'
import { Button } from 'ui'

export default function CompanyPage() {
  return (
    <Layout>
      <NextSeo title="Company | Openstead" description="Meet Openstead Inc., an early-stage company building a better home for developers and their projects." openGraph={{ title: 'Company | Openstead', url: 'https://openstead.tech/company' }} />
      <SectionContainer className="py-16 md:py-24">
        <p className="text-primary text-sm mb-4">Openstead Inc.</p>
        <h1 className="text-foreground text-4xl md:text-5xl max-w-3xl">Building a better home for developers and their projects.</h1>
        <p className="text-foreground-light text-lg max-w-2xl mt-6">We are an early-stage team building Openstead. We are still growing, and we want this page to reflect where we actually are.</p>
      </SectionContainer>
      <div className="border-t border-default"><SectionContainer>
        <SectionHeader title="Our story" />
        <p className="text-foreground-light text-lg max-w-2xl">Openstead has been funded with $5,455 in bootstrapped funds. We are working toward our next stage and are open to conversations with potential investors.</p>
        <a className="text-primary hover:underline inline-block mt-5" href="mailto:hello@openstead.tech?subject=Openstead%20investment%20inquiry">Talk to us about investing</a>
      </SectionContainer></div>
      <div className="border-t border-default"><SectionContainer>
        <SectionHeader title="Press" />
        <p className="text-foreground-light text-lg max-w-2xl">There is no press coverage to share yet. Read our blog for product updates, or contact us for a press inquiry.</p>
        <div className="flex gap-6 mt-5 text-primary"><Link href="/blog" className="hover:underline">Read the blog</Link><a href="mailto:hello@openstead.tech?subject=Openstead%20press%20inquiry" className="hover:underline">Press inquiries</a></div>
      </SectionContainer></div>
      <div className="border-t border-default"><SectionContainer>
        <SectionHeader title="Join the team" />
        <p className="text-foreground-light text-lg max-w-2xl">We have no open roles right now. Our careers page will show opportunities when they become available.</p>
        <Button asChild variant="primary" size="medium" className="mt-6"><Link href="/careers">View careers</Link></Button>
      </SectionContainer></div>
      <div className="border-t border-default"><SectionContainer>
        <SectionHeader title="Community" />
        <p className="text-foreground-light text-lg max-w-2xl">Our Discord community link will be added when the server is ready. In the meantime, follow our updates on GitHub.</p>
        <Link href="https://github.com/openstead-tech" target="_blank" className="text-primary hover:underline inline-block mt-5">Openstead on GitHub</Link>
      </SectionContainer></div>
    </Layout>
  )
}
