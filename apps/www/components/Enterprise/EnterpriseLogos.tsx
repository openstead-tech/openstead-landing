import React from 'react'
import { cn } from 'ui'

const logos = [
  { image: '/brand-assets/openstead-mark.svg', alt: 'Openstead Postgres', name: 'Postgres' },
  { image: '/brand-assets/openstead-mark.svg', alt: 'Openstead Studio', name: 'Studio' },
  { image: '/brand-assets/openstead-mark.svg', alt: 'Openstead Auth', name: 'Auth' },
  { image: '/brand-assets/openstead-mark.svg', alt: 'Openstead Storage', name: 'Storage' },
  { image: '/brand-assets/openstead-mark.svg', alt: 'Openstead projects', name: 'Projects' },
]

interface Props {
  className?: string
}

const EnterpriseLogos: React.FC<Props> = ({ className }) => {
  return (
    <div
      className={cn(
        'flex lg:grid grid-cols-2 xl:flex flex-nowrap gap-4 md:gap-8 lg:gap-4 2xl:gap-8',
        className
      )}
      suppressHydrationWarning
    >
      {logos.map((logo) => (
        <div key={`ent-logo-${logo.name}`} className="h-12 lg:h-12 w-max flex items-center gap-2">
          <img
            src={logo.image}
            alt={logo.alt}
            className="
              w-auto block
              h-10 min-h-10!
              md:h-12 md:min-h-12!
              lg:h-11 lg:min-h-11!
              2xl:h-12 2xl:min-h-12!
            "
            draggable={false}
          />
          <span className="text-foreground-lighter text-sm">{logo.name}</span>
        </div>
      ))}
    </div>
  )
}

export default EnterpriseLogos
