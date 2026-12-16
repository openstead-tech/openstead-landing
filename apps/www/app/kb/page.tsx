import type { Metadata } from 'next'
import { ArrowRight, CircleHelp, LifeBuoy, ShieldCheck } from 'lucide-react'
import KbLayout from './KbLayout'
import { canonicalAlternates } from '@/lib/canonical'

export const metadata: Metadata = {
  title: 'Knowledge Base | Openstead',
  description: 'Answers and guides for Openstead.',
  alternates: canonicalAlternates('/kb'),
}

const topics = [
  { title: 'FAQs', description: 'Answers to common questions about Openstead.', href: '/kb/topics/faqs', icon: CircleHelp },
  { title: 'Support', description: 'Get help with an account, billing, or project.', href: '/support', icon: LifeBuoy },
  { title: 'Security', description: 'Security reports and account protection.', href: '/security', icon: ShieldCheck },
]

export default function KnowledgeBasePage() {
  return (
    <KbLayout>
      <section className="relative isolate overflow-hidden border-b bg-background px-6 py-28 text-center">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,transparent_0_31px,currentColor_32px),repeating-linear-gradient(90deg,transparent_0_31px,currentColor_32px)]" />
        <div className="relative mx-auto max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-foreground-light">Knowledge base</p>
          <h1 className="text-5xl tracking-tight sm:text-6xl">Knowledge base</h1>
          <p className="text-lg text-foreground-light">Answers, troubleshooting, and support for building with Openstead.</p>
          <a href="/kb/topics/faqs" className="mx-auto flex max-w-md items-center rounded-lg border bg-background px-4 py-3 text-left text-sm text-foreground-light shadow-sm">Browse frequently asked questions <ArrowRight size={16} className="ml-auto" /></a>
        </div>
      </section>
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-16">
        <section className="space-y-8">
          <h2 className="text-xl font-medium">Featured topics</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {topics.map(({ title, description, href, icon: Icon }) => (
              <li key={title}><a href={href} className="group flex min-h-64 flex-col rounded-lg border bg-surface-100 p-6 shadow-sm transition hover:bg-surface-200">
                <Icon size={24} strokeWidth={1.5} /><h3 className="mt-auto text-xl font-medium">{title}</h3>
                <p className="mt-2 text-sm text-foreground-light">{description}</p><ArrowRight size={16} className="mt-4 transition group-hover:translate-x-1" />
              </a></li>
            ))}
          </ul>
        </section>
        <section className="space-y-6">
          <h2 className="text-xl font-medium">All guides</h2>
          <p className="border-t py-5 text-sm text-foreground-light">Openstead guides are being prepared. Browse the FAQs or contact support in the meantime.</p>
        </section>
      </div>
    </KbLayout>
  )
}
