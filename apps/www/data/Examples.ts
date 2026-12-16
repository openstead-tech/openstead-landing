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
const author_url = 'https://github.com/openstead-tech'
const examples: Example[] = [
  {
    type: 'example', tags: ['Next.js'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Next.js Starter', description: 'Start a Next.js application with Openstead.',
    author, author_url, repo_name: 'openstead-tech/nextjs-starter', repo_url: 'https://github.com/openstead-tech/nextjs-starter',
  },
  {
    type: 'example', tags: ['Laravel'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Laravel Starter', description: 'Connect a Laravel application to Openstead.',
    author, author_url, repo_name: 'openstead-tech/laravel-starter', repo_url: 'https://github.com/openstead-tech/laravel-starter',
  },
  {
    type: 'example', tags: ['Django'], products: [PRODUCT_NAMES.DATABASE],
    title: 'Django Starter', description: 'Build a Django application with an Openstead database.',
    author, author_url, repo_name: 'openstead-tech/django-starter', repo_url: 'https://github.com/openstead-tech/django-starter',
  },
  {
    type: 'example', tags: ['Python'], products: [PRODUCT_NAMES.DATABASE],
    title: 'Python Worker Starter', description: 'Start a Python worker connected to Openstead.',
    author, author_url, repo_name: 'openstead-tech/python-worker-starter', repo_url: 'https://github.com/openstead-tech/python-worker-starter',
  },
  {
    type: 'example', tags: ['JavaScript'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION, PRODUCT_NAMES.STORAGE],
    title: 'Openstead JavaScript', description: 'Explore the Openstead JavaScript client and its examples.',
    author, author_url, repo_name: 'openstead-tech/openstead-js', repo_url: 'https://github.com/openstead-tech/openstead-js',
  },
  {
    type: 'example', tags: ['MCP'], products: [PRODUCT_NAMES.DATABASE],
    title: 'Studio MCP', description: 'Connect your development agent to Openstead Studio.',
    author, author_url, repo_name: 'openstead-tech/studio-mcp', repo_url: 'https://github.com/openstead-tech/studio-mcp',
  },
]

export default examples
