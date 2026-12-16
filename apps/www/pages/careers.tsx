import Layout from '~/components/Layouts/Default'
import SectionContainer from '~/components/Layouts/SectionContainer'
import { NextSeo } from 'next-seo'
import Image from 'next/image'
import Link from 'next/link'

const photos = [
  { src: '/images/openstead/careers/4078342.jpg', alt: 'Developer working on a laptop', credit: 'Mario Amé', href: 'https://www.pexels.com/photo/person-using-black-dell-laptop-computer-4078342/' },
  { src: '/images/openstead/careers/3987066.jpg', alt: 'Developer working remotely at a desk', credit: 'Vlad Bagacian', href: 'https://www.pexels.com/photo/person-working-remotely-3987066/' },
  { src: '/images/openstead/careers/34804003.jpg', alt: 'Modern workspace with code on a laptop', credit: 'Daniil Komov', href: 'https://www.pexels.com/photo/modern-workspace-with-laptop-and-code-display-34804003/' },
]

export default function CareersPage() {
  return (
    <Layout>
      <NextSeo title="Careers | Openstead" description="Explore future opportunities at Openstead Inc." openGraph={{ title: 'Careers | Openstead', url: 'https://openstead.tech/careers' }} />
      <SectionContainer className="py-16 md:py-24">
        <p className="text-primary text-sm mb-4">Careers at Openstead</p>
        <h1 className="text-foreground text-4xl md:text-5xl max-w-3xl">Build what comes next with us.</h1>
        <p className="text-foreground-light text-lg max-w-2xl mt-6">Openstead is growing, but we do not have any open positions right now. Check this page for future roles.</p>
        <Link href="/company" className="text-primary hover:underline inline-block mt-5">Meet Openstead</Link>
      </SectionContainer>
      <SectionContainer className="pt-0"><div className="grid gap-4 md:grid-cols-3">
        {photos.map((photo) => <figure key={photo.src}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" /></div>
          <figcaption className="text-foreground-lighter text-xs mt-2">Photo by <a href={photo.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{photo.credit} / Pexels</a></figcaption>
        </figure>)}
      </div></SectionContainer>
      <div className="border-t border-default"><SectionContainer>
        <h2 className="text-foreground text-2xl">Open positions</h2>
        <p className="text-foreground-light mt-3">There are no open positions at the moment.</p>
        <p className="text-foreground-light mt-3 max-w-2xl">A Discord community link will appear here when it is available. Until then, you can follow our progress on <a href="https://github.com/openstead-tech" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub</a>.</p>
      </SectionContainer></div>
    </Layout>
  )
}
