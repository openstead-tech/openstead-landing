'use client'

import MainProducts from '~/data/MainProducts'
import ProductModules from '~/data/ProductModules'
import dynamic from 'next/dynamic'

import { Hero } from './Hero'

const Products = dynamic(() => import('@/components/Products/index'))
const CTASection = dynamic(() => import('./CTASection').then((mod) => mod.CTASection))

const products = {
  ...Object.fromEntries(
    Object.entries(MainProducts).map(([key, product]) => [key, { ...product, url: '/#products' }])
  ),
  vector: { ...ProductModules.vector, url: '/#products' },
  'data-api': {
    name: 'Data APIs',
    icon: '',
    description: 'Connect your applications to your Postgres data.',
    description_short: 'Connect apps to your data.',
    label: '',
    url: '/#products',
  },
}

export function HomeContent() {
  return (
    <>
      <header><Hero /></header>
      <section id="products" className="relative">
        <Products products={products} />
      </section>
      <section id="cta"><CTASection /></section>
    </>
  )
}
