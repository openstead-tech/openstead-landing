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
    type: 'example', tags: ['Next.js', 'Stripe', 'Vercel'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Stripe Subscriptions Starter',
    description: 'The all-in-one subscription starter kit for high-performance SaaS applications, powered by Stripe, Supabase, and Vercel.',
    author, author_url, repo_name: 'opensteadhq/nextjs-subscription-payments',
    repo_url: 'https://github.com/opensteadhq/nextjs-subscription-payments',
  },
  {
    type: 'example', tags: ['Next.js', 'Vercel'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Next.js Starter',
    description: 'A Next.js App Router template configured with cookie-based auth using Supabase, TypeScript and Tailwind CSS.',
    author, author_url, repo_name: 'opensteadhq/nextjs-auth-starter',
    repo_url: 'https://github.com/opensteadhq/nextjs-auth-starter',
  },
  {
    type: 'example', tags: ['Next.js', 'OpenAI', 'Vercel'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'AI Chatbot',
    description: 'An open-source AI chatbot app template built with Next.js, the Vercel AI SDK, OpenAI, and Supabase.',
    author, author_url, repo_name: 'opensteadhq/vercel-ai-chatbot',
    repo_url: 'https://github.com/opensteadhq/vercel-ai-chatbot',
  },
  {
    type: 'example', tags: ['LangChain', 'Next.js'], products: [PRODUCT_NAMES.DATABASE],
    title: 'LangChain + Next.js Starter',
    description: 'Starter template and example use-cases for LangChain projects in Next.js, including chat, agents, and retrieval.',
    author, author_url, repo_name: 'opensteadhq/langchain-nextjs-template',
    repo_url: 'https://github.com/opensteadhq/langchain-nextjs-template',
  },
  {
    type: 'example', tags: ['Flutter'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION, PRODUCT_NAMES.STORAGE],
    title: 'Flutter User Management',
    description: 'Get started with Supabase and Flutter by building a user management app with auth, file storage, and database.',
    author, author_url, repo_name: 'opensteadhq/openstead-kb/examples/user-management/flutter-user-management',
    repo_url: 'https://github.com/opensteadhq/openstead-kb/tree/master/examples/user-management/flutter-user-management',
  },
  {
    type: 'example', tags: ['Expo'], products: [PRODUCT_NAMES.DATABASE, PRODUCT_NAMES.AUTHENTICATION],
    title: 'Expo React Native Starter',
    description: 'An extended version of create-t3-turbo implementing authentication on both the web and mobile applications.',
    author, author_url, repo_name: 'opensteadhq/create-t3-turbo',
    repo_url: 'https://github.com/opensteadhq/create-t3-turbo',
  },
]

export default examples
