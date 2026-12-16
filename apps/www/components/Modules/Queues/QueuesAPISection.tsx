import React, { type FC, type ReactNode } from 'react'
import { cn } from 'ui'
import { TextLink } from 'ui-patterns/TextLink'

import CodeWindow from '@/components/CodeWindow'
import SectionContainer from '@/components/Layouts/SectionContainer'

const codeSnippet = `-- Requires pgmq to be enabled on your Postgres project
SELECT pgmq.create('subscribers');
SELECT pgmq.send('subscribers', '{"email":"hello@example.com"}');
SELECT * FROM pgmq.read('subscribers', 30, 1);`

interface Props {
  id: string
  label: ReactNode
  heading: ReactNode
  subheading: ReactNode
  className?: string
  cta?: {
    label: string
    url: string
  }
}

const QueuesAPISection: FC<Props> = (props) => {
  return (
    <SectionContainer
      id={props.id}
      className={cn(
        'mx-auto lg:max-w-6xl flex flex-col md:flex-row justify-between items-center gap-8',
        props.className
      )}
    >
      <div className="flex flex-col gap-2 max-w-md">
        <span className="label">{props.label}</span>
        <h2 className="h2 m-0!">{props.heading}</h2>
        <p className="p text-foreground-lighter!">{props.subheading}</p>
        {props.cta && (
          <TextLink
            hasChevron
            label={props.cta.label}
            url={props.cta.url}
            className="mt-2"
          />
        )}
      </div>
      <div className="w-full grow rounded-lg max-w-lg">
        <CodeWindow
          code={codeSnippet}
          lang="sql"
          className="
              h-full xl:text-lg!
              [&_.synthax-highlighter]:pb-8!
              [&_.synthax-highlighter]:xl:min-h-[240px]
            "
        />
      </div>
    </SectionContainer>
  )
}

export default QueuesAPISection
