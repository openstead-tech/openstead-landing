import type { Metadata } from 'next'
import KbLayout from '../../KbLayout'
import { canonicalAlternates } from '@/lib/canonical'

export const metadata: Metadata = {
  title: 'FAQs | Openstead Knowledge Base',
  description: 'Frequently asked questions about Openstead.',
  alternates: canonicalAlternates('/kb/topics/faqs'),
}

const questions = [
  { title: 'Where do I manage my projects?', answer: 'Sign in to Openstead Studio to view and manage your projects.', href: 'https://openstead-studio.onrender.com/', topic: 'Platform' },
  { title: 'How do I get help with my account or project?', answer: 'Open a ticket in Studio so our team can review the details.', href: '/support/new', topic: 'Support' },
  { title: 'Where can I find the Privacy Policy?', answer: 'The policy is published on the Openstead website.', href: '/privacy', topic: 'Privacy' },
]

export default function FaqPage() {
  return (
    <KbLayout>
      <section className="relative overflow-hidden border-b px-6 py-24 text-center">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,transparent_0_31px,currentColor_32px),repeating-linear-gradient(90deg,transparent_0_31px,currentColor_32px)]" />
        <div className="relative mx-auto max-w-3xl space-y-5">
          <a href="/kb" className="text-sm text-foreground-light">Knowledge base</a>
          <h1 className="text-5xl tracking-tight sm:text-6xl">FAQs</h1>
          <p className="text-lg text-foreground-light">Frequently asked questions and their answers.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl space-y-8 px-6 py-16">
        <h2 className="text-xl font-medium">FAQs</h2>
        <div className="border-b border-t py-3 text-sm text-foreground-light">All &nbsp; Platform &nbsp; Support &nbsp; Privacy</div>
        <p className="text-xs text-foreground-light">{questions.length} of {questions.length} guides shown</p>
        <ul className="divide-y border-t">
          {questions.map(({ title, answer, href, topic }) => (
            <li key={title}><a href={href} className="block py-5 hover:text-primary">
              <h3 className="text-base font-medium">{title}</h3><p className="mt-1 text-sm text-foreground-light">{answer}</p>
              <span className="mt-2 block text-xs text-foreground-lighter">FAQs, {topic}</span>
            </a></li>
          ))}
        </ul>
      </section>
    </KbLayout>
  )
}
