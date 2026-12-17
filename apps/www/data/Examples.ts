import { PRODUCT_NAMES } from 'shared-data/products'

export type Example = {
  type: string
  tags: string[]
  products: PRODUCT_NAMES[]
  title: string
  description: string
  author?: string
  author_url?: string
  author_img?: string
  repo_name?: string
  repo_url?: string
  vercel_deploy_url?: string
  demo_url?: string
}

const author = 'Openstead'
const author_url = 'https://github.com/opensteadhq'
const examples: Example[] = [
  {
    type: 'example', tags: ['Next.js'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Next.js Starter', description: 'A minimal Next.js app with TypeScript and Tailwind CSS, ready to deploy on Openstead.',
    author, author_url, repo_name: 'opensteadhq/nextjs-starter', repo_url: 'https://github.com/opensteadhq/nextjs-starter',
  },
  {
    type: 'example', tags: ['Laravel'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Laravel Starter', description: 'A deployable Laravel starter configured for Openstead hosting.',
    author, author_url, repo_name: 'opensteadhq/laravel-starter', repo_url: 'https://github.com/opensteadhq/laravel-starter',
  },
  {
    type: 'example', tags: ['Django'], products: [PRODUCT_NAMES.DATABASE],
    title: 'Django Starter', description: 'A deployable Django starter for Openstead hosting.',
    author, author_url, repo_name: 'opensteadhq/django-starter', repo_url: 'https://github.com/opensteadhq/django-starter',
  },
  {
    type: 'example', tags: ['Python'], products: [PRODUCT_NAMES.DATABASE],
    title: 'Python Worker Starter', description: 'Run a Python background worker or scheduled job on Openstead.',
    author, author_url, repo_name: 'opensteadhq/python-worker-starter', repo_url: 'https://github.com/opensteadhq/python-worker-starter',
  },
  {
    type: 'example', tags: ['JavaScript'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION, PRODUCT_NAMES.STORAGE],
    title: 'JavaScript SDK', description: 'Explore the Openstead JavaScript client source.',
    author, author_url, repo_name: 'opensteadhq/openstead-js', repo_url: 'https://github.com/opensteadhq/openstead-js',
  },
  {
    type: 'example', tags: ['Flutter'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Flutter SDK', description: 'Explore the Openstead Flutter client source.',
    author, author_url, repo_name: 'opensteadhq/openstead-flutter', repo_url: 'https://github.com/opensteadhq/openstead-flutter',
  },
]

export default examples
