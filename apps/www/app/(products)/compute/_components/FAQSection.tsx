import { FaqList } from '~/components/FaqList'

const faqs = [
  {
    question: 'Is Compute generally available?',
    answer: 'No. Compute is in private alpha. Availability, supported runtimes, and limits will be confirmed before wider access.',
  },
  {
    question: 'How does Compute relate to Edge Functions?',
    answer: 'Compute is being developed for backend services and longer-running workloads. Edge Functions are intended for smaller request-driven tasks.',
  },
  {
    question: 'Which regions and runtimes are supported?',
    answer: 'Availability depends on the alpha environment. We will confirm supported regions and runtimes with each participant.',
  },
  {
    question: 'How will pricing work?',
    answer: 'Compute pricing has not been announced. We will show pricing before enabling paid usage.',
  },
  {
    question: 'How do I get access?',
    answer: 'Join the private alpha waitlist. We will contact selected teams as capacity becomes available.',
  },
]

export function FAQSection() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="sm:py-18 mx-auto px-6 py-16 md:py-24 lg:px-16 lg:py-24 xl:px-20">
        <h2 className="h3 text-center">Frequently asked questions</h2>
        <div className="my-16">
          <FaqList items={faqs} />
        </div>
      </div>
    </div>
  )
}
