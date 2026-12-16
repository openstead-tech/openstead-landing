import SectionContainer from '~/components/Layouts/SectionContainer'
import React, { FC } from 'react'

import { CustomerLogo, CustomerQuote } from '../../pages/contact/sales'
import EnterpriseFormQuotes from '../EnterpriseFormQuotes'
import RequestADemoForm from '../Forms/RequestADemoForm'

interface Props {}

const UseCases: FC<Props> = (props) => {
  return (
    <SectionContainer className="text grid gap-8 lg:gap-12 md:grid-cols-2">
      <div className="lg:pb-8 md:h-full w-full flex flex-col justify-between gap-2">
        <div className="flex flex-col gap-2 md:max-w-md">
          <h2 className="h1 m-0!">Request a demo</h2>
          <p className="md:text-lg text-foreground-lighter">
            We can take your requirements and show you how Openstead can help you achieve your goals.
          </p>
        </div>
        <EnterpriseFormQuotes
          className="hidden md:flex"
          tabs={[
            {
              label: (
                <CustomerLogo
                  title="Postgres"
                  logo="/brand-assets/openstead-mark.svg"
                />
              ),
              panel: (
                <CustomerQuote
                  quote="Start with a Postgres project and build on SQL."
                  author="Openstead Inc."
                />
              ),
            },
            {
              label: (
                <CustomerLogo title="Studio" logo="/brand-assets/openstead-mark.svg" />
              ),
              panel: (
                <CustomerQuote
                  quote="Use Studio to inspect your schema and project data."
                  author="Openstead Inc."
                />
              ),
            },
            {
              label: (
                <CustomerLogo
                  title="Projects"
                  logo="/brand-assets/openstead-mark.svg"
                />
              ),
              panel: (
                <CustomerQuote
                  quote="Keep project data and access settings in one dashboard."
                  author="Openstead Inc."
                  className="max-w-none"
                />
              ),
            },
          ]}
        />
      </div>
      <RequestADemoForm />
      <EnterpriseFormQuotes
        className="md:hidden mt-4"
        tabs={[
          {
            label: (
              <CustomerLogo
                title="Postgres"
                logo="/brand-assets/openstead-mark.svg"
              />
            ),
            panel: (
              <CustomerQuote
                quote="Start with a Postgres project and build on SQL."
                author="Openstead Inc."
              />
            ),
          },
          {
            label: (
              <CustomerLogo title="Studio" logo="/brand-assets/openstead-mark.svg" />
            ),
            panel: (
              <CustomerQuote
                quote="Use Studio to inspect your schema and project data."
                author="Openstead Inc."
              />
            ),
          },
          {
            label: (
              <CustomerLogo title="Projects" logo="/brand-assets/openstead-mark.svg" />
            ),
            panel: (
              <CustomerQuote
                quote="Keep project data and access settings in one dashboard."
                author="Openstead Inc."
                className="max-w-none"
              />
            ),
          },
        ]}
      />
    </SectionContainer>
  )
}

export default UseCases
