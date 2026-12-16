import SectionContainer from '~/components/Layouts/SectionContainer'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Enable vectors',
    description: 'Add the pgvector extension to your Postgres database.',
    code: 'CREATE EXTENSION IF NOT EXISTS vector;',
  },
  {
    number: '02',
    title: 'Store embeddings',
    description: 'Keep embeddings beside the rest of your application data.',
    code: 'CREATE TABLE items (\n  id bigserial PRIMARY KEY,\n  embedding vector(3)\n);',
  },
  {
    number: '03',
    title: 'Find similar items',
    description: 'Order results by vector distance with ordinary SQL.',
    code: 'SELECT id FROM items\nORDER BY embedding <=>\n  \'[0.1, 0.2, 0.3]\'\nLIMIT 5;',
  },
]

export default function VectorQuickstartSection() {
  return (
    <SectionContainer>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-primary mb-3 text-sm">GET STARTED</p>
          <h2 className="heading-gradient text-3xl md:text-4xl">From embeddings to answers</h2>
          <p className="text-foreground-lighter mt-3 max-w-xl">
            A small example of vector search in Postgres. Run each step in your project’s SQL editor.
          </p>
        </div>
        <Link
          href="https://github.com/pgvector/pgvector"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary inline-flex items-center gap-2 text-sm"
        >
          Explore pgvector <ArrowUpRight size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {steps.map((step) => (
          <div key={step.number} className="bg-background border-background-overlay-default rounded-2xl border p-6">
            <span className="text-foreground-lighter font-mono text-sm">{step.number}</span>
            <h3 className="text-foreground mt-5 text-xl">{step.title}</h3>
            <p className="text-foreground-lighter mt-2 min-h-12 text-sm">{step.description}</p>
            <pre className="bg-alternative text-foreground-light mt-6 overflow-x-auto rounded-lg p-4 text-xs leading-6"><code>{step.code}</code></pre>
          </div>
        ))}
      </div>
    </SectionContainer>
  )
}
