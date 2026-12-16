import SectionContainerWithCn from '~/components/Layouts/SectionContainerWithCn'

import { DocumentationButton } from '@/components/DocumentationButton'
import { StartYourProjectButton } from '@/components/StartYourProjectButton'

export function Hero() {
  return (
    <SectionContainerWithCn>
      <div className="flex flex-col gap-6 lg:gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-end">
          <div>
            <h1 className="text-foreground text-3xl sm:text-5xl sm:leading-none">
              <span className="block">Postgres</span>
            </h1>
            <p className="font-heading font-medium tracking-normal text-foreground-lighter text-3xl sm:text-5xl sm:leading-none">
              without the hassle
            </p>
          </div>
          <p className="text-foreground-lighter text-sm lg:text-base">
            Build on Postgres with Openstead. Manage your schema and data in Studio, and keep
            your database portable.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StartYourProjectButton variant="primary" buttonLocation="Product Page Hero - Database" />
          <DocumentationButton
            href="/docs/guides/database/overview"
            buttonLocation="Product Page Hero - Database"
          />
        </div>
      </div>
    </SectionContainerWithCn>
  )
}
