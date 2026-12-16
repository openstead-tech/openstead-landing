import RequestADemoForm from '~/components/Forms/RequestADemoForm'
import DefaultLayout from '~/components/Layouts/Default'
import SectionContainer from '~/components/Layouts/SectionContainer'
import { NextSeo } from 'next-seo'
import Image from 'next/image'
import { cn } from 'ui'

const data = {
  meta_title: 'Contact Sales | Openstead',
  meta_description: 'Talk with Openstead about your project, requirements, and pricing.',
}

const ContactSales = () => (
  <>
    <NextSeo
      title={data.meta_title}
      description={data.meta_description}
      openGraph={{
        title: data.meta_title,
        description: data.meta_description,
        url: 'https://openstead.tech/contact/sales',
      }}
    />
    <DefaultLayout className="min-h-fit!">
      <SectionContainer className="text grid gap-8 lg:gap-12 md:grid-cols-2">
        <div className="md:px-4 lg:pb-8 md:h-full w-full flex flex-col justify-between gap-2">
          <div className="flex flex-col gap-2 md:max-w-md">
            <h1 className="h1 m-0!">Talk to our Sales team</h1>
            <p className="md:text-lg text-foreground-lighter">
              Tell us what you are building and what you need. Our team will follow up with you.
            </p>
          </div>
        </div>
        <RequestADemoForm />
      </SectionContainer>
    </DefaultLayout>
  </>
)

export const CustomerQuote = ({
  quote,
  author,
  className,
}: {
  quote: string
  author: string
  className?: string
}) => (
  <div
    className={cn('text-foreground flex text-base lg:text-lg flex-col gap-1 max-w-xs', className)}
  >
    <p>"{quote}"</p>
    <p className="text-foreground-lighter text-sm">{author}</p>
  </div>
)

export const CustomerLogo = ({ title, logo }: { title: string; logo: string }) => (
  <div className="relative h-8 max-h-5 xl:max-h-6 w-20 max-w-20 md:w-28 xl:max-w-28">
    <Image
      fill
      src={logo}
      alt={`${title} logo`}
      priority
      draggable={false}
      className="
        bg-no-repeat m-0
        object-left object-contain
        in-data-[theme*=dark]:brightness-200
        in-data-[theme*=dark]:contrast-0
        in-data-[theme*=dark]:filter
      "
    />
  </div>
)

export default ContactSales
